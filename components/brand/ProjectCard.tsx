"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { SITE_COLORS, logoFor } from "@/lib/site-config";
import { miaPath } from "@/lib/minbar/routes";
import type { BrandProject } from "@/lib/minbar/brand-projects";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { flyToCart } from "@/lib/minbar/cart-feedback";
import { useBrandGive } from "./useBrandGive";
import { IconArrow, IconBag, IconRepeat, KindIcon } from "./Icons";
import { GivingWaves } from "./Motifs";

const W = SITE_COLORS.waves;
const T = SITE_COLORS.ramps.teal;
/** Design palettes for the waves behind a missing photo. */
const WAVES_ACCENT = [T[100], W[4], W[3], T[100], W[4]];
const WAVES_TEAL = [W[6], W[4], W[3], W[2], W[4]];

const kindOf = (p: BrandProject) => p.kind ?? (p.regionKey === "quds" ? "aqsa" : "support");
const coverTone = (p: BrandProject) =>
  p.kind === "zakat" || p.kind === "aqsa" ? "bg-teal-600 text-teal-100" : p.regionKey === "quds" ? "bg-teal-700 text-teal-50" : "bg-night-2 text-teal-200";

/** The design's project cover: photo (or giving waves and the cause icon), region, badges and cause. */
export function ProjectCover({ p, tall = false, className = "" }: { p: BrandProject; tall?: boolean; className?: string }) {
  const t = useTranslations("Brand");
  const locale = useLocale();
  const [broken, setBroken] = useState(false);
  const image = !broken ? p.image : null;
  const accent = p.kind === "zakat" || p.kind === "aqsa";
  const region = p.regionKey ? t(`prog.${p.regionKey}.t`) : p.regionLabel;
  return (
    <div className={`relative overflow-hidden ${coverTone(p)} ${tall ? "aspect-[16/9] max-h-[440px] w-full" : "aspect-[3/2]"} ${className}`}>
      <GivingWaves className={`absolute bottom-0 left-1/2 -translate-x-1/2 ${tall ? "h-64" : "h-40"}`} rings={5} stroke={6} gap={7} palette={accent ? WAVES_ACCENT : WAVES_TEAL} opacity={0.9} />
      <div className={`absolute bottom-0 left-1/2 grid -translate-x-1/2 place-items-center ${tall ? "h-28 w-20" : "h-16 w-14"}`}>
        <KindIcon kind={kindOf(p)} size={tall ? 48 : 30} className="text-teal-300" />
      </div>
      {image && (
        // eslint-disable-next-line @next/next/no-img-element -- CMS photograph with an error fallback
        <img src={image} alt={p.imageAlt || p.title} loading="lazy" onError={() => setBroken(true)} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night/90 via-teal-500/35 to-transparent" />
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG wordmark */}
      <img src={logoFor(locale, true)} alt="" aria-hidden="true" className={`pointer-events-none absolute bottom-2.5 end-3 w-auto opacity-95 ${tall ? "h-12" : "h-9"}`} />
      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
        {region ? <span className="rounded bg-teal-500 px-2.5 py-1 text-xs font-bold text-white shadow">{region}</span> : <span />}
        <span className="flex gap-1.5">
          {p.monthly && (
            <span className="flex items-center gap-1 rounded bg-night px-2.5 py-1 text-xs font-bold text-white">
              <IconRepeat size={12} /> {t("common.regular")}
            </span>
          )}
          {p.urgent && <span className="rounded bg-sun px-2.5 py-1 text-xs font-bold text-night shadow">{t("common.urgent")}</span>}
        </span>
      </div>
      {p.kindLabel && <span className="absolute bottom-3 start-3 rounded bg-white px-2.5 py-1 text-xs font-bold text-night">{p.kindLabel}</span>}
    </div>
  );
}

/** Raised of goal, donors and the progress bar. Open-ended campaigns show only what was raised. */
export function Progress({ p }: { p: BrandProject }) {
  const t = useTranslations("Brand");
  const { format, formatNumber } = useMinbarMoney();
  const pct = p.goal ? Math.min(100, Math.round((p.raised / p.goal) * 100)) : null;
  return (
    <div className="mb-4">
      <div className="mb-1.5 flex items-baseline justify-between gap-2 text-sm">
        <span>
          <span className="num text-lg font-bold text-teal-900" dir="ltr">
            {format(p.raised)}
          </span>
          {p.goal ? (
            <span className="text-stone-600">
              {" "}
              {t("common.of")} <span dir="ltr">{format(p.goal)}</span>
            </span>
          ) : null}
        </span>
        <span className="text-stone-600">
          <span className="num font-bold text-teal-900">{formatNumber(p.donors)}</span> {t("common.donors")}
        </span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-stone-200" role="progressbar" aria-valuenow={pct ?? undefined} aria-valuemin={0} aria-valuemax={100} aria-label={t("common.progress")}>
        <div className="h-full rounded-full bg-gradient-to-l from-teal-400 to-teal-600" style={{ width: `${pct ?? 100}%` }} />
      </div>
      {pct != null && <p className="mt-1 text-xs font-semibold text-night">{t("common.reached", { p: pct })}</p>}
    </div>
  );
}

/** The design's interactive project card: pick an amount, donate now, add to the basket. */
export default function ProjectCard({ p, view = "grid" }: { p: BrandProject; view?: "grid" | "list" }) {
  const t = useTranslations("Brand");
  const locale = useLocale();
  const router = useRouter();
  const { symbol, code } = useMinbarMoney();
  const give = useBrandGive(p, { card: true });
  const [other, setOther] = useState(false);
  const [added, setAdded] = useState(false);
  const path = miaPath("projectDetail", locale, p.slug);
  const list = view === "list";
  const ready = give.given.usd > 0 && !give.belowMinimum();

  return (
    <article
      className={`group flex overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-[0_28px_60px_-30px_rgba(0,61,85,.55)] ${list ? "flex-col md:flex-row" : "flex-col"}`}
    >
      <Link href={path} tabIndex={-1} aria-hidden="true" className={list ? "md:w-80 md:shrink-0" : ""}>
        <ProjectCover p={p} className={list ? "md:aspect-auto md:h-full md:min-h-60" : ""} />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 font-kufi text-xl font-bold leading-snug text-teal-900">
          <Link href={path} className="hover:text-teal-700">
            {p.title}
          </Link>
        </h3>
        <p className={`mb-4 text-[15px] leading-7 text-stone-600 ${list ? "line-clamp-3" : "line-clamp-2"}`}>{p.summary}</p>
        <div className="mt-auto">
          <Progress p={p} />
          {!p.zakat && (
            <div className="mb-3 flex gap-1.5" role="group" aria-label={t("donate.amount", { c: code })}>
              {give.options.slice(0, 3).map((o, i) => (
                <button
                  key={`${o.value}-${i}`}
                  type="button"
                  aria-pressed={!other && give.picked === i}
                  onClick={() => {
                    give.pick(i);
                    setOther(false);
                  }}
                  className={`num flex h-10 min-w-0 flex-1 items-center justify-center truncate rounded-xl border px-1 text-[15px] font-bold transition ${
                    !other && give.picked === i ? "border-teal-500 bg-teal-100 text-night" : "border-stone-300 text-teal-900 hover:border-teal-500"
                  }`}
                >
                  <span dir="ltr">{o.label}</span>
                </button>
              ))}
              {other ? (
                <span className="relative flex flex-[1.4]">
                  <label htmlFor={`amt-${p.slug}`} className="sr-only">
                    {t("donate.other")}
                  </label>
                  <input
                    id={`amt-${p.slug}`}
                    autoFocus
                    inputMode="numeric"
                    placeholder={t("donate.other")}
                    value={give.custom}
                    onChange={(e) => give.type(e.target.value)}
                    className="num h-10 w-full min-w-0 rounded-xl border border-teal-500 bg-teal-100 pe-7 ps-2.5 text-center text-[15px] font-bold text-night placeholder:text-[13px] placeholder:font-semibold placeholder:text-night/60 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  />
                  {!give.shares && <span className="pointer-events-none absolute inset-y-0 end-2.5 grid place-items-center text-[13px] font-bold text-night/70">{symbol}</span>}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setOther(true)}
                  className="flex h-10 flex-1 items-center justify-center whitespace-nowrap rounded-xl border border-dashed border-stone-300 px-1 text-[13px] font-bold text-teal-700 transition hover:border-teal-500"
                >
                  {t("donate.other")}
                </button>
              )}
            </div>
          )}
          {p.zakat ? (
            <>
              <Link href={path} className="btn-shine flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-teal-500 font-bold text-white transition hover:bg-teal-600">
                {t("prog.giveOnce")} <IconArrow size={18} />
              </Link>
              <Link href={`${miaPath("zakatCalculator", locale)}#calculator`} className="mx-auto mt-2 flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-teal-700 hover:bg-teal-50">
                {t("prog.z.calcCta")}
              </Link>
            </>
          ) : (
            <>
              <button
                type="button"
                disabled={!ready}
                onClick={() => {
                  if (give.add("once")) router.push(miaPath("checkout", locale));
                }}
                className="btn-shine flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-teal-500 font-bold text-white transition hover:bg-teal-600 disabled:opacity-50"
              >
                {t("common.donateNow")}{" "}
                {give.label && (
                  <span className="num" dir="ltr">
                    {give.label}
                  </span>
                )}{" "}
                <IconArrow size={18} />
              </button>
              <button
                type="button"
                disabled={!ready}
                onClick={(e) => {
                  const from = e.currentTarget.getBoundingClientRect();
                  if (!give.add("once")) return;
                  flyToCart(from);
                  setAdded(true);
                  setTimeout(() => setAdded(false), 1800);
                }}
                className="mx-auto mt-2 flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-teal-700 hover:bg-teal-50 disabled:opacity-50"
              >
                <IconBag size={16} /> {added ? t("cards.added") : t("cards.quickAdd")}
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
