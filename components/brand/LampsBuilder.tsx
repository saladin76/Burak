"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { SITE_COLORS as C } from "@/lib/site-config";
import { miaPath } from "@/lib/minbar/routes";
import { addToCart, type CartGiftDetails } from "@/lib/minbar/cart";
import { flyToCart } from "@/lib/minbar/cart-feedback";
import type { BrandProject } from "@/lib/minbar/brand-projects";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { useProjectPricing } from "@/hooks/useProjectPricing";
import { useDonationAmount } from "@/hooks/useDonationAmount";
import CertificatePreview from "./CertificatePreview";
import { IconArrow, IconBag, IconRepeat } from "./Icons";

/** Upper bound on one order, as in the design (its goal of a million lamps). */
const MAX_LAMPS = 1_000_000;
const QUICK_COUNTS = [100, 1000, 10000, 100000];
const LAMP_BODY = "#0a3a4f";
const LAMP_LIGHT = "#fff6d8";
const LAMP_METAL = "#9a7214";

function Lantern({ lit, i }: { lit: boolean; i: number }) {
  return (
    <svg viewBox="0 0 40 70" className={`h-full w-full transition-all duration-700 ${lit ? "drop-shadow-[0_0_10px_rgba(235,205,122,.9)]" : "opacity-40"}`} style={{ transitionDelay: `${(i % 10) * 30}ms` }} aria-hidden="true">
      <path d="M20 0v6" stroke={C.brass} strokeWidth="2" />
      <path d="M12 6h16l-3 6H15Z" fill={LAMP_METAL} />
      <path d="M10 12h20l4 22c0 10-6 18-14 22-8-4-14-12-14-22Z" fill={lit ? C.flame : LAMP_BODY} stroke={C.brass} strokeWidth="1.6" />
      {lit && <ellipse cx="20" cy="32" rx="5" ry="8" fill={LAMP_LIGHT} />}
      <path d="M17 56h6l-3 8Z" fill={LAMP_METAL} />
    </svg>
  );
}

/**
 * The lamp builder from the design (`components/LampsBuilder.tsx`) on the lamps
 * campaign: packages, a free count, the name on the certificate, monthly, and a
 * live window of lanterns plus the certificate preview.
 *
 * A lamp is one share of the campaign (its share price, per currency where the
 * dashboard sets one); a plain amount campaign prices a lamp at its smallest
 * amount. The basket row carries the lamp count, and a name turns the row into
 * a gift without delivery, so the certificate is issued in that name.
 */
export default function LampsBuilder({ project }: { project: BrandProject }) {
  const t = useTranslations("BrandLamps");
  const tBrand = useTranslations("Brand");
  const locale = useLocale();
  const router = useRouter();
  const { formatNumber } = useMinbarMoney();
  const { fromChip, labelOf } = useDonationAmount();
  const { chips, sharePrice } = useProjectPricing(project, [10]);
  const lamp = sharePrice ?? chips.reduce<(typeof chips)[number] | null>((min, c) => (!min || c.usd < min.usd ? c : min), null);
  const pkgs = t.raw("pkgs") as { n: number; t: string; d: string }[];
  const forOpts = t.raw("forOpts") as string[];
  const certFor = t.raw("certFor") as string[];

  const [n, setN] = useState(5);
  const [mode, setMode] = useState(0);
  const [name, setName] = useState("");
  const [monthly, setMonthly] = useState(false);
  const [added, setAdded] = useState(false);

  const priceOf = (count: number) => labelOf(fromChip(lamp, count));
  const given = fromChip(lamp, n);
  /* A graded scale: the window holds 50 lanterns, each one 1, 10, 100 … lamps. */
  const unit = n <= 50 ? 1 : Math.pow(10, Math.ceil(Math.log10(n / 50)));
  const shown = Math.min(50, Math.ceil(n / unit));
  const setCount = (value: number) => setN(Math.min(MAX_LAMPS, Math.max(1, Math.floor(value) || 1)));

  const commit = () => {
    if (!lamp || !(given.usd > 0)) return false;
    const gift: CartGiftDetails | undefined = name.trim()
      ? { recipientName: name.trim(), recipientPhone: "", recipientEmail: "", message: forOpts[mode] ?? "", channels: [], showAmount: true }
      : undefined;
    addToCart({
      projectId: project.slug,
      title: project.title,
      typeKey: monthly ? "recurring" : "project",
      freqKey: monthly ? "monthly" : "once",
      amount: given.usd,
      currency: "USD",
      ...(given.local ? { local: given.local } : {}),
      ...(project.shares ? { shareCount: n } : {}),
      ...(gift ? { gift } : {}),
    });
    return true;
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (commit()) router.push(miaPath("checkout", locale));
        }}
        className="rounded-2xl border border-stone-200 bg-white p-6 md:p-8"
      >
        <h2 className="font-kufi text-2xl font-bold text-teal-900">{t("pkgT")}</h2>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {pkgs.map((p) => (
            <button
              type="button"
              key={p.n}
              aria-pressed={n === p.n}
              onClick={() => setN(p.n)}
              className={`flex flex-col justify-start rounded-2xl border p-4 text-start transition ${n === p.n ? "border-accent-500 bg-accent-100 ring-4 ring-accent-400/20" : "border-stone-200 hover:border-teal-500"}`}
            >
              <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                <b className="font-kufi text-lg leading-snug text-teal-900 sm:text-xl">{p.t}</b>
                {lamp && (
                  <span className="num font-bold text-accent-700" dir="ltr">
                    {priceOf(p.n)}
                  </span>
                )}
              </span>
              <span className="mt-1 block text-sm text-stone-600">{p.d}</span>
            </button>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl bg-stone-100 p-3">
          <span className="ps-2 text-sm font-semibold text-stone-600">{t("count")}</span>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="−" onClick={() => setCount(n - 1)} className="grid h-11 w-11 place-items-center rounded-xl bg-white text-xl font-bold text-teal-900">
              −
            </button>
            <input
              inputMode="numeric"
              aria-label={t("count")}
              value={n}
              onChange={(e) => setCount(Number(e.target.value.replace(/[^\d]/g, "")))}
              className="num h-11 w-28 rounded-xl border border-stone-300 bg-white text-center text-xl font-bold text-teal-900"
            />
            <button type="button" aria-label="+" onClick={() => setCount(n + 1)} className="grid h-11 w-11 place-items-center rounded-xl bg-white text-xl font-bold text-teal-900">
              +
            </button>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {QUICK_COUNTS.map((v) => (
            <button
              type="button"
              key={v}
              onClick={() => setN(v)}
              aria-pressed={n === v}
              className={`num h-9 rounded-md px-3 text-sm font-bold transition ${n === v ? "bg-accent-700 text-white" : "bg-stone-100 text-teal-900 hover:bg-accent-100"}`}
            >
              {formatNumber(v)}
            </button>
          ))}
          {lamp && <span className="ms-auto text-xs text-stone-600">{t("priceNote", { p: lamp.label })}</span>}
        </div>

        <fieldset className="mt-6">
          <legend className="mb-2 text-sm font-semibold text-stone-600">{t("forT")}</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {forOpts.map((o, i) => (
              <button
                type="button"
                key={o}
                aria-pressed={mode === i}
                onClick={() => setMode(i)}
                className={`min-h-12 rounded-xl border px-3 py-2 text-sm font-semibold ${mode === i ? "border-teal-900 bg-teal-900 text-white" : "border-stone-300 text-teal-900 hover:border-teal-500"}`}
              >
                {o}
              </button>
            ))}
          </div>
          <label className="mt-3 grid gap-1.5 text-sm font-semibold text-stone-600">
            {t("name")}
            <input value={name} maxLength={120} onChange={(e) => setName(e.target.value)} className="h-12 rounded-xl border border-stone-300 bg-stone-50 px-4 text-base text-ink focus:border-teal-500 focus:bg-white focus:outline-none" />
          </label>
        </fieldset>

        <label className="mt-5 flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-stone-200 p-4">
          <span className="flex items-center gap-2 font-semibold text-teal-900">
            <IconRepeat size={18} /> {t("monthly")}
          </span>
          <input type="checkbox" checked={monthly} onChange={(e) => setMonthly(e.target.checked)} className="h-6 w-6 accent-teal-700" />
        </label>

        <div className="mt-6 flex gap-2">
          <button
            type="submit"
            disabled={!lamp}
            className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-accent-500 px-3 py-3 text-center text-lg font-bold leading-snug text-white shadow-[0_0_40px_-8px_rgba(0,125,165,.9)] hover:bg-accent-600 disabled:opacity-50"
          >
            {(n === 1 ? t("btnOne", { x: priceOf(1) }) : t("btn", { n: formatNumber(n), x: priceOf(n) })) + (monthly ? ` · ${tBrand("common.monthly")}` : "")} <IconArrow size={20} />
          </button>
          <button
            type="button"
            disabled={!lamp}
            aria-label={tBrand("cards.quickAdd")}
            title={tBrand("cards.quickAdd")}
            onClick={(e) => {
              const from = e.currentTarget.getBoundingClientRect();
              if (!commit()) return;
              flyToCart(from);
              setAdded(true);
              setTimeout(() => setAdded(false), 2200);
            }}
            className={`grid h-14 w-14 place-items-center rounded-2xl border-2 ${added ? "border-olive bg-olive text-white" : "border-teal-900/15 text-teal-900"}`}
          >
            <IconBag />
          </button>
        </div>
        <p className="mt-3 text-sm text-stone-600" aria-live="polite">
          {added ? tBrand("cards.added") : t("certNote")}
        </p>
      </form>

      <div className="grid content-start gap-6">
        <div className="relative overflow-hidden rounded-2xl bg-night px-6 pb-8 pt-10 text-center">
          <div className="pattern-khatam absolute inset-0 opacity-10" />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-2/3 transition-opacity duration-700"
            style={{ background: "radial-gradient(60% 70% at 50% 25%, rgba(235,205,122,.28), transparent 70%)", opacity: Math.min(1, 0.25 + shown / 25) }}
          />
          <div className="relative mx-auto grid max-w-md grid-cols-10 gap-x-1.5 gap-y-3">
            {Array.from({ length: 50 }, (_, i) => (
              <div key={i} className="aspect-[4/7]">
                <Lantern lit={i < shown} i={i} />
              </div>
            ))}
          </div>
          <p className="relative mt-6 font-kufi text-3xl font-bold text-accent-300">
            <span className="num">{formatNumber(n)}</span> {t("lit")}
          </p>
          <p className="relative mt-2 inline-flex items-center gap-2 rounded bg-white/10 px-3 py-1 text-sm text-teal-200">
            <span className="inline-block h-4 w-2.5 rounded-sm bg-flame" aria-hidden="true" />
            {t("scale", { u: formatNumber(unit) })}
          </p>
        </div>

        <CertificatePreview
          locale={locale}
          variant="lamp"
          heading={t("certT")}
          toLabel={`${t("certLine", { n: formatNumber(n) })} ${certFor[mode] ?? ""}`}
          name={name || "…"}
          body={t("hadith")}
          dua={t("docs.dua")}
          refLabel={t("docs.ref")}
          dateLabel={t("docs.date")}
          sign={t("docs.sign")}
          verifyLabel={t("docs.verify")}
        />
      </div>
    </div>
  );
}
