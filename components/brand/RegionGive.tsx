"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { miaPath } from "@/lib/minbar/routes";
import type { BrandProject, BrandRegion } from "@/lib/minbar/brand-projects";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { flyToCart } from "@/lib/minbar/cart-feedback";
import { useBrandGive } from "./useBrandGive";
import { ZAKAT_AMOUNT_EVENT } from "./ZakatCalculator";
import { IconArrow, IconBag, IconCheck, IconRepeat, IconShield, KindIcon } from "./Icons";

const inRegion = (r: BrandRegion, p: BrandProject) => (r === "quds" ? p.regionKey === "quds" : p.regionKey !== "quds");
/** Design presets (USD), used when a campaign has no amounts of its own. */
const PRESETS = { zakat: [100, 250, 500, 1000, 2500], monthly: [20, 50, 100, 150, 200] } as const;
/** The time a monthly plan charges on its day: the recurring page's default. */
const CHARGE_TIME = { hour: 14, minute: 30 };

/**
 * Choose Al-Quds or Gaza, then (monthly) the programme, then the amount, from
 * the design's `components/RegionGive.tsx`. Used by the monthly and zakat pages
 * over the campaigns the server passes in (zakat campaigns, or the programmes
 * the dashboard lists on the monthly page).
 *
 * Monthly plans run until the donor stops them (the app has no fixed plan
 * length), so the design's duration picker is not offered; the donor picks the
 * charge day, and the summary shows a year of giving.
 */
export default function RegionGive({ mode, projects }: { mode: "monthly" | "zakat"; projects: BrandProject[] }) {
  const t = useTranslations("Brand");
  const locale = useLocale();
  const router = useRouter();
  const { symbol, format, formatLocal } = useMinbarMoney();
  const [region, setRegion] = useState<BrandRegion>("quds");
  useEffect(() => {
    const r = new URLSearchParams(window.location.search).get("region");
    if (r === "gaza" || r === "quds") setRegion(r);
  }, []);
  const options = useMemo(() => projects.filter((p) => inRegion(region, p)), [projects, region]);
  const [id, setId] = useState(options[0]?.id ?? "");
  useEffect(() => setId(options[0]?.id ?? ""), [options]);
  const proj = options.find((p) => p.id === id) ?? options[0];

  const give = useBrandGive(proj, { presets: PRESETS[mode] });
  const [day, setDay] = useState(1);
  const [fromCalc, setFromCalc] = useState(false);
  const [added, setAdded] = useState(false);

  /* The zakat calculator hands its result here, in the visitor's currency. */
  useEffect(() => {
    if (mode !== "zakat") return;
    const on = (e: Event) => {
      const v = Math.round((e as CustomEvent<number>).detail);
      if (v > 0) {
        give.type(String(v));
        setFromCalc(true);
        document.getElementById("give")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    window.addEventListener(ZAKAT_AMOUNT_EVENT, on);
    return () => window.removeEventListener(ZAKAT_AMOUNT_EVENT, on);
  }, [mode, give]);

  const freq = mode === "monthly" ? "monthly" : "once";
  const ready = Boolean(proj) && give.given.usd > 0 && !give.belowMinimum(freq);
  const add = () =>
    give.add(freq, mode === "monthly" ? { typeKey: "recurring", schedule: { dayOfMonth: day, ...CHARGE_TIME } } : { typeKey: "zakat" });
  const regionImg = (r: BrandRegion) => projects.find((p) => inRegion(r, p) && p.image)?.image;
  const yearly = give.given.local ? formatLocal(give.given.local.amount * 12) : format(give.given.usd * 12);
  const step = (n: number) => <span className="num grid h-8 w-8 place-items-center rounded-md bg-accent-500 text-sm text-white">{n}</span>;

  return (
    <div id="give" className="grid scroll-mt-28 gap-6 lg:grid-cols-[1.35fr_1fr]">
      <div className="grid content-start gap-6">
        <section className="rounded-2xl border border-stone-200 bg-white p-5 md:p-6">
          <h2 className="flex items-center gap-3 font-kufi text-xl font-bold text-teal-900">
            {step(1)}
            {t("prog.regionT")}
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {(["quds", "gaza"] as const).map((r) => {
              const on = region === r;
              const img = regionImg(r);
              return (
                <button
                  key={r}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setRegion(r)}
                  className={`group relative h-40 overflow-hidden rounded-xl text-start text-white transition sm:h-44 ${on ? "ring-4 ring-accent-500 ring-offset-2" : "opacity-90 hover:opacity-100"}`}
                >
                  <div className={`absolute inset-0 ${r === "quds" ? "bg-accent-700" : "bg-accent-600"}`} />
                  {img && (
                    // eslint-disable-next-line @next/next/no-img-element -- CMS photograph
                    <img src={img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-accent-700/95 via-accent-700/45 to-transparent" />
                  <span className={`absolute end-3 top-3 grid h-7 w-7 place-items-center rounded-full border-2 ${on ? "border-white bg-accent-500" : "border-white/80 bg-black/10"}`}>
                    {on && <IconCheck size={14} />}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                    <span className="brand-label font-kufi text-xl font-extrabold sm:text-2xl">{t(`prog.${r}.t`)}</span>
                    <span className="mt-2 line-clamp-2 block text-xs leading-5 text-white/90 sm:text-sm sm:leading-6">{t(`prog.${r}.d`)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {mode === "monthly" && (
          <section className="rounded-2xl border border-stone-200 bg-white p-5 md:p-6">
            <h2 className="flex items-center gap-3 font-kufi text-xl font-bold text-teal-900">
              {step(2)}
              {t("prog.programT")}
            </h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {options.map((p) => {
                const on = proj?.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setId(p.id)}
                    className={`flex items-start gap-3 rounded-xl border p-3 text-start transition ${on ? "border-accent-500 bg-accent-100/60" : "border-stone-200 hover:border-accent-400"}`}
                  >
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${on ? "bg-accent-500 text-white" : "bg-stone-100 text-accent-600"}`}>
                      <KindIcon kind={p.kind ?? "support"} size={22} />
                    </span>
                    <span>
                      <b className="block font-kufi text-[15px] text-teal-900">{p.title}</b>
                      <span className="mt-0.5 line-clamp-2 block text-xs leading-5 text-stone-600">{p.summary}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        <section className="rounded-2xl border border-stone-200 bg-white p-5 md:p-6">
          <h2 className="flex items-center gap-3 font-kufi text-xl font-bold text-teal-900">
            {step(mode === "monthly" ? 3 : 2)}
            {t("prog.amountT")}
            {mode === "monthly" && <span className="rounded bg-accent-100 px-2 py-0.5 text-xs font-bold text-accent-700">{t("prog.perMonth")}</span>}
          </h2>
          <div className="mt-4 flex flex-wrap gap-2 sm:grid sm:grid-cols-5">
            {give.options.map((o, i) => {
              const on = !give.custom && give.picked === i;
              return (
                <button
                  key={`${o.value}-${i}`}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    give.pick(i);
                    setFromCalc(false);
                  }}
                  className={`num h-12 flex-[1_1_30%] rounded-lg border text-lg font-bold transition ${on ? "border-accent-500 bg-accent-500 text-white" : "border-stone-200 text-teal-900 hover:border-accent-400"}`}
                >
                  <span dir="ltr">{o.label}</span>
                </button>
              );
            })}
          </div>
          <label className="relative mt-3 block">
            <span className="sr-only">{t("prog.other")}</span>
            {!give.shares && <span className="pointer-events-none absolute inset-y-0 start-4 grid place-items-center font-bold text-teal-700">{symbol}</span>}
            <input
              inputMode="numeric"
              value={give.custom}
              placeholder={t("prog.other")}
              onChange={(e) => {
                give.type(e.target.value);
                setFromCalc(false);
              }}
              className="num h-12 w-full rounded-lg border border-stone-200 bg-stone-50 pe-4 ps-12 text-lg font-bold text-teal-900 focus:border-accent-400 focus:bg-white"
            />
          </label>
          {mode === "monthly" && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-semibold text-stone-600">
                {t("prog.day")}
                <select value={day} onChange={(e) => setDay(Number(e.target.value))} className="h-12 rounded-lg border border-stone-200 bg-stone-50 px-3 text-base font-semibold text-teal-900 focus:border-accent-400">
                  {Array.from({ length: 28 }, (_, i) => i + 1).map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}
          {fromCalc && (
            <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-accent-600">
              <IconCheck size={15} /> {t("prog.z.fromCalc")}
            </p>
          )}
        </section>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="grain relative overflow-hidden rounded-2xl bg-accent-700 text-white shadow-[0_30px_60px_-30px_rgba(0,61,85,.7)]">
          <div className="p-6">
            <p className="text-sm font-semibold text-accent-300">{t("prog.summary")}</p>
            <p className="num mt-2 font-kufi text-5xl font-extrabold">
              <span dir="ltr">{give.label || "—"}</span>
              {mode === "monthly" && <span className="ms-2 text-lg font-semibold text-accent-300">/ {t("prog.perMonth")}</span>}
            </p>
            {mode === "monthly" && (
              <div className="mt-5" aria-label={t("prog.m.yearT")}>
                <p className="mb-2 text-xs font-semibold text-accent-300">{t("prog.m.yearT")}</p>
                <div className="grid h-8 grid-cols-12 items-end gap-1">
                  {Array.from({ length: 12 }, (_, i) => (
                    <span
                      key={i}
                      className="rounded-sm bg-accent-400 transition-all duration-500"
                      style={{ transitionDelay: `${i * 35}ms`, height: `${18 + Math.min(14, (give.given.usd / 200) * 14)}px`, alignSelf: "end" }}
                    />
                  ))}
                </div>
              </div>
            )}
            <dl className="mt-5 grid gap-3 border-t border-white/15 pt-5 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-accent-300">{t("prog.to")}</dt>
                <dd className="text-end font-bold">{t(`prog.${region}.t`)}</dd>
              </div>
              {mode === "monthly" && (
                <div className="flex justify-between gap-3">
                  <dt className="text-accent-300">{t("prog.day")}</dt>
                  <dd className="text-end font-bold">{t("prog.dayShort", { d: day })}</dd>
                </div>
              )}
              {mode === "monthly" && give.given.usd > 0 && (
                <div className="flex justify-between gap-3">
                  <dt className="text-accent-300">{t("prog.total")}</dt>
                  <dd className="num text-end font-bold" dir="ltr">
                    {yearly}
                  </dd>
                </div>
              )}
              {proj && (
                <div className="flex justify-between gap-3">
                  <dt className="flex items-center gap-1.5 text-accent-300">{mode === "monthly" ? <IconRepeat size={14} /> : <KindIcon kind="zakat" size={15} />}</dt>
                  <dd className="text-end font-bold">{proj.title}</dd>
                </div>
              )}
            </dl>
          </div>
          <div className="grid gap-2 bg-accent-600/40 p-4">
            <button
              type="button"
              disabled={!ready}
              onClick={() => {
                if (add()) router.push(miaPath("checkout", locale));
              }}
              className="btn-shine flex h-14 items-center justify-center gap-2 rounded-lg bg-white text-lg font-bold text-accent-700 transition hover:bg-accent-100 disabled:opacity-50"
            >
              {mode === "monthly" ? t("prog.giveMonthly") : t("prog.giveOnce")} <IconArrow size={20} />
            </button>
            <button
              type="button"
              disabled={!ready}
              onClick={(e) => {
                const from = e.currentTarget.getBoundingClientRect();
                if (!add()) return;
                flyToCart(from);
                setAdded(true);
                setTimeout(() => setAdded(false), 2200);
              }}
              className="flex h-11 items-center justify-center gap-2 rounded-lg border border-white/30 text-sm font-semibold hover:bg-white/10 disabled:opacity-50"
            >
              <IconBag size={17} /> {added ? t("cards.added") : t("prog.addCart")}
            </button>
            <p className="mt-1 flex items-center justify-center gap-1.5 text-xs text-accent-300">
              <IconShield size={14} /> {t("prog.secure")}
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
