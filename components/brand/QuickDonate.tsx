"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { miaPath } from "@/lib/minbar/routes";
import type { BrandProject } from "@/lib/minbar/brand-projects";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { flyToCart } from "@/lib/minbar/cart-feedback";
import { useBrandGive } from "./useBrandGive";
import { IconBag, IconGift, IconRepeat, IconShield } from "./Icons";

/**
 * The design's quick-donation form (`components/QuickDonate.tsx`): project
 * picker (grouped Al-Quds / Gaza & Palestine), one-off or monthly, the
 * campaign's own amounts with "most chosen" on the second, a free amount, donate
 * (to checkout) and add to basket. `lockProject` hides the picker on a project page.
 */
export default function QuickDonate({ projects, initial, lockProject = false }: { projects: BrandProject[]; initial?: BrandProject; lockProject?: boolean }) {
  const t = useTranslations("Brand");
  const locale = useLocale();
  const router = useRouter();
  const { code, symbol } = useMinbarMoney();
  const [id, setId] = useState(initial?.id ?? projects[0]?.id ?? "");
  const project = useMemo(() => projects.find((p) => p.id === id) ?? initial ?? projects[0], [projects, id, initial]);
  const [freq, setFreq] = useState<"once" | "monthly">("once");
  const [added, setAdded] = useState(false);
  const give = useBrandGive(project);
  const monthlyOk = Boolean(project?.monthly) && !give.shares;

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const a = Number(sp.get("amount"));
    if (a > 0) give.type(String(a));
    if (sp.get("freq") === "monthly" && monthlyOk) setFreq("monthly");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!monthlyOk) setFreq("once");
  }, [monthlyOk]);

  if (!project) return null;
  const ready = give.given.usd > 0 && !give.belowMinimum(freq);
  const popular = give.options.length > 1 ? 1 : 0;
  const quds = projects.filter((p) => p.regionKey === "quds");
  const rest = projects.filter((p) => p.regionKey !== "quds");

  return (
    <form
      id="donate"
      onSubmit={(e) => {
        e.preventDefault();
        if (give.add(freq)) router.push(miaPath("checkout", locale));
      }}
      className="relative scroll-mt-32 rounded-2xl border border-stone-200 bg-white p-5 shadow-[0_30px_80px_-40px_rgba(0,61,85,.55)] sm:p-7"
      aria-label={t("donate.formLabel")}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="font-kufi text-2xl font-bold text-teal-900">{t("donate.title")}</h2>
        <span className="flex items-center gap-1.5 text-xs font-medium text-olive">
          <IconShield size={16} /> {t("donate.secure")}
        </span>
      </div>

      {!lockProject && (
        <div className="mb-4">
          <label htmlFor="qd-project" className="mb-1.5 block text-sm font-semibold text-stone-600">
            {t("donate.chooseProject")}
          </label>
          <select
            id="qd-project"
            value={project.id}
            onChange={(e) => setId(e.target.value)}
            className="h-12 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-[15px] font-medium text-ink focus:border-teal-500 focus:outline-none"
          >
            {quds.length > 0 && (
              <optgroup label={t("donate.groupQuds")}>
                {quds.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </optgroup>
            )}
            {rest.length > 0 && (
              <optgroup label={t("donate.groupGaza")}>
                {rest.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </optgroup>
            )}
          </select>
        </div>
      )}

      <fieldset className="mb-4">
        <legend className="sr-only">{t("donate.type")}</legend>
        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-stone-100 p-1">
          {(["once", "monthly"] as const).map((f) => (
            <button
              key={f}
              type="button"
              disabled={f === "monthly" && !monthlyOk}
              aria-pressed={freq === f}
              onClick={() => setFreq(f)}
              className={`flex h-11 items-center justify-center gap-1.5 rounded-xl text-[15px] font-semibold transition ${
                freq === f ? "bg-teal-900 text-white shadow" : "text-teal-900 hover:bg-white/70"
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {f === "monthly" && <IconRepeat size={16} />}
              {f === "once" ? t("common.once") : t("common.monthly")}
            </button>
          ))}
        </div>
        {!monthlyOk && <p className="mt-1.5 text-xs text-stone-600">{t("donate.noMonthly")}</p>}
      </fieldset>

      <fieldset className="mb-4">
        <legend className="mb-1.5 text-sm font-semibold text-stone-600">{t("donate.amount", { c: code })}</legend>
        <div className={`grid gap-2 ${give.options.length > 3 ? "grid-cols-4" : "grid-cols-3"}`}>
          {give.options.map((o, i) => {
            const on = !give.custom && give.picked === i;
            return (
              <button
                key={`${o.value}-${i}`}
                type="button"
                aria-pressed={on}
                onClick={() => give.pick(i)}
                className={`num relative h-14 rounded-xl border text-lg font-bold transition ${
                  on ? "border-teal-500 bg-teal-100 text-night ring-2 ring-teal-400/40" : "border-stone-300 text-teal-900 hover:border-teal-500"
                }`}
              >
                {i === popular && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-teal-900 px-2 py-0.5 font-sans text-[10px] font-semibold text-white">
                    {t("donate.popular")}
                  </span>
                )}
                <span dir="ltr">{o.label}</span>
              </button>
            );
          })}
        </div>
        <label htmlFor="qd-custom" className="sr-only">
          {t("donate.other")}
        </label>
        <div className="relative mt-2">
          <input
            id="qd-custom"
            inputMode="numeric"
            placeholder={t("donate.other")}
            value={give.custom}
            onChange={(e) => give.type(e.target.value)}
            className="h-12 w-full rounded-xl border border-stone-300 bg-stone-50 pe-10 ps-4 text-[15px] focus:border-teal-500 focus:outline-none"
          />
          {!give.shares && <span className="pointer-events-none absolute inset-y-0 end-4 grid place-items-center font-bold text-stone-600">{symbol}</span>}
        </div>
      </fieldset>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={!ready}
          className="flex h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-teal-500 text-lg font-bold text-white shadow-[0_12px_30px_-12px_rgba(0,125,165,1)] transition hover:bg-teal-600 disabled:opacity-50"
        >
          {t("donate.donateWith")}{" "}
          {give.label && (
            <span className="num" dir="ltr">
              {give.label}
            </span>
          )}
          {freq === "monthly" && <span className="text-base font-semibold">{t("common.monthly")}</span>}
        </button>
        <button
          type="button"
          aria-label={t("donate.addToCart")}
          title={t("donate.addToCart")}
          disabled={!ready}
          onClick={(e) => {
            const from = e.currentTarget.getBoundingClientRect();
            if (!give.add(freq)) return;
            flyToCart(from);
            setAdded(true);
            setTimeout(() => setAdded(false), 2200);
          }}
          className={`grid h-14 w-14 place-items-center rounded-2xl border-2 transition ${added ? "border-olive bg-olive text-white" : "border-teal-900/15 text-teal-900 hover:border-teal-500"}`}
        >
          <IconBag />
        </button>
      </div>
      <p className="mt-2 h-5 text-center text-sm font-semibold text-olive" aria-live="polite">
        {added ? t("donate.added") : ""}
      </p>

      <div className="flex items-center justify-between text-sm">
        <Link href={`/${locale}/gift`} className="flex items-center gap-1.5 font-semibold text-teal-700 hover:text-teal-900">
          <IconGift size={17} /> {t("donate.gift")}
        </Link>
        <Link href={miaPath("bankAccounts", locale)} className="text-stone-600 underline-offset-4 hover:underline">
          {t("donate.bankTransfer")}
        </Link>
      </div>
    </form>
  );
}
