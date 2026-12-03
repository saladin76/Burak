import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { miaPath, slugFor } from "@/lib/minbar/routes";
import { listReports } from "@/lib/minbar/cms";
import { readImpactFigures } from "@/lib/minbar/impact";
import { formatMoney } from "@/lib/minbar/money";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import PageHero from "@/components/brand/PageHero";
import { GivingWaves } from "@/components/brand/Motifs";
import { IconArrow, KindIcon } from "@/components/brand/Icons";
import { SITE_COLORS as C } from "@/lib/site-config";

interface Props {
  params: Promise<{ locale: string }>;
}

/** Figures move with every confirmed donation; ten minutes is fresh enough for a report. */
export const revalidate = 600;

const NAMESPACES = ["Brand", "BrandReports"] as const;

const REGION_COLOR = { quds: C.action, gaza: C.navy } as const;
/** The dark segment would vanish on the night card's legend: the design lightens it there. */
const legendColor = (c: string) => (c === C.navy ? C.waves[4] : c);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "BrandReports" });
  return buildManagedPageMetadata("reports", locale, {
    title: t("title"),
    description: t("text"),
    path: `/${slugFor("reports", locale)}`,
  });
}

/**
 * Our impact & reports, built from the approved design (`app/[lang]/reports/page.tsx`).
 *
 * - Figure tiles, by cause and by region: confirmed donations
 *   (`lib/minbar/impact.ts`, docs/PORT_PLAN.md decision 7), in US dollars.
 * - Annual reports: the dashboard's reports CMS (`listReports`).
 * - "How does your gift reach Al-Quds?": fixed brand copy.
 *
 * A section with no data is not rendered.
 */
export default async function ReportsPage({ params }: Props) {
  const { locale } = await params;
  const [t, tb, impact, reports] = await Promise.all([
    getTranslations({ locale, namespace: "BrandReports" }),
    getTranslations({ locale, namespace: "Brand" }),
    readImpactFigures(locale),
    listReports(locale).catch(() => []),
  ]);
  const money = (n: number) => formatMoney(n, "USD", `${locale}-u-nu-latn`, { maximumFractionDigits: 0 });
  const count = (n: number) => new Intl.NumberFormat("en-US").format(n);
  const steps = t.raw("steps") as { t: string; d: string }[];

  const tiles = impact && impact.allTime.usd > 0
    ? [
        { v: money(impact.allTime.usd), l: t("raisedAll") },
        { v: count(impact.allTime.donations), l: t("donationsAll") },
        { v: count(impact.allTime.projects), l: t("projectsAll") },
        { v: money(impact.thisYear.usd), l: t("raisedYear") },
        { v: count(impact.thisYear.donations), l: t("donationsYear") },
        { v: count(impact.thisYear.projects), l: t("projectsYear") },
      ]
    : [];
  const byKind = impact?.byKind ?? [];
  const byRegion = impact?.byRegion ?? [];
  const maxKind = Math.max(1, ...byKind.map((k) => k.usd));
  const regionTotal = byRegion.reduce((a, r) => a + r.usd, 0);
  const regionLabel = { quds: tb("donate.groupQuds"), gaza: tb("donate.groupGaza") };
  let acc = 0;

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <PageHero home={{ href: miaPath("home", locale), label: tb("common.home") }} title={t("title")} kicker={t("kicker")}>
        {t("text")}
      </PageHero>

      {tiles.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-14">
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {tiles.map((s, i) => (
              <div key={s.l} className={`rounded-2xl border p-5 text-start ${i < 3 ? "border-teal-900 bg-teal-900 text-white" : "border-stone-200 bg-white"}`}>
                <p className={`num text-3xl font-bold ${i < 3 ? "text-accent-300" : "text-teal-900"}`} dir="ltr">
                  {s.v}
                </p>
                <p className={`mt-2 text-sm ${i < 3 ? "text-teal-100" : "text-stone-600"}`}>{s.l}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-stone-600">{t("usdNote")}</p>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 pt-16">
        <h2 className="mb-8 font-kufi text-2xl font-bold text-teal-900 md:text-3xl">{t("howTitle")}</h2>
        <ol className="grid gap-4 md:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.t} className="rounded-2xl border border-stone-200 bg-white p-5">
              <span className="num grid h-10 w-10 place-items-center rounded-full bg-teal-900 font-bold text-white">{i + 1}</span>
              <h3 className="mt-3 font-kufi text-lg font-bold text-teal-900">{s.t}</h3>
              <p className="mt-1 text-sm leading-7 text-stone-600">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {(byKind.length > 0 || byRegion.length > 0) && (
        <section className={`mx-auto grid max-w-7xl gap-8 px-5 pt-16 ${byKind.length > 0 && byRegion.length > 0 ? "lg:grid-cols-[1.5fr_1fr]" : ""}`}>
          {byKind.length > 0 && (
            <div className="rounded-2xl border border-stone-200 bg-white p-6 md:p-8">
              <h2 className="mb-6 font-kufi text-2xl font-bold text-teal-900">{t("byKind")}</h2>
              <ul className="space-y-4">
                {byKind.map(({ kind, label, usd }) => (
                  <li key={kind} className="grid grid-cols-[auto_9rem_1fr_auto] items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-teal-100 text-teal-700">
                      <KindIcon kind={kind} size={20} />
                    </span>
                    <span className="font-semibold text-teal-900">{label}</span>
                    <span className="h-3 overflow-hidden rounded-full bg-stone-100">
                      <span className="block h-full rounded-full bg-teal-500" style={{ width: `${(usd / maxKind) * 100}%` }} />
                    </span>
                    <span className="num font-bold text-teal-900" dir="ltr">
                      {money(usd)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {byRegion.length > 0 && (
            <div className="relative overflow-hidden rounded-2xl bg-night p-6 text-white md:p-8">
              <GivingWaves className="pointer-events-none absolute -bottom-6 end-[-30px] h-60 w-auto" opacity={0.15} />
              <h2 className="relative mb-6 font-kufi text-2xl font-bold">{t("byRegion")}</h2>
              <svg viewBox="0 0 42 42" className="relative mx-auto h-48 w-48 -rotate-90" role="img" aria-label={t("byRegion")}>
                {byRegion.map(({ region, usd }) => {
                  const pct = (usd / regionTotal) * 100;
                  const el = (
                    <circle key={region} cx="21" cy="21" r="15.9" fill="none" stroke={REGION_COLOR[region]} strokeWidth="6" strokeDasharray={`${pct} ${100 - pct}`} strokeDashoffset={-acc} />
                  );
                  acc += pct;
                  return el;
                })}
              </svg>
              <ul className="relative mt-6 space-y-2">
                {byRegion.map(({ region, usd }) => (
                  <li key={region} className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full" style={{ background: legendColor(REGION_COLOR[region]) }} />
                    <span>{regionLabel[region]}</span>
                    <span className="num ms-auto font-bold" dir="ltr">
                      {money(usd)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 pt-16">
        {reports.length > 0 && (
          <>
            <h2 className="mb-6 font-kufi text-2xl font-bold text-teal-900">{t("annual")}</h2>
            <div className="mb-10 grid gap-4 sm:grid-cols-3">
              {reports.map((r) => (
                <a key={r.id} href={r.fileUrl} target="_blank" rel="noopener" className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-5 hover:border-teal-500">
                  <span className="num grid h-16 w-14 shrink-0 place-items-center rounded-b-md rounded-t-full bg-accent-100 text-lg font-bold text-accent-700">{r.year ?? "PDF"}</span>
                  <span>
                    <span className="block font-bold text-teal-900">{t("download")}</span>
                    {r.title && <span className="mt-1 block text-sm text-stone-600">{r.title}</span>}
                  </span>
                </a>
              ))}
            </div>
          </>
        )}
        <Link href={miaPath("projects", locale)} className="inline-flex h-12 items-center gap-2 rounded-lg bg-accent-500 px-6 font-bold text-white hover:bg-accent-600">
          {t("contribute")} <IconArrow size={18} />
        </Link>
      </section>
    </MinbarMessages>
  );
}
