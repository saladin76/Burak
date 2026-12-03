import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { miaPath, slugFor } from "@/lib/minbar/routes";
import { SITE_COLORS as C, SITE_CONFIG, localized, siteName } from "@/lib/site-config";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import PageHero from "@/components/brand/PageHero";
import VideoCard from "@/components/brand/VideoCard";
import { GivingWaves } from "@/components/brand/Motifs";
import { IconArrow } from "@/components/brand/Icons";

interface Props {
  params: Promise<{ locale: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["Brand", "BrandAbout"] as const;

const T = C.ramps.teal;
const WAVES_DARK = [T[200], T[300], C.waves[3]];
const WAVES_LIGHT = [T[500], C.tile, C.waves[3]];
const BODIES = ["assembly", "board", "audit"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "BrandAbout" });
  return buildManagedPageMetadata("about", locale, {
    title: t("title"),
    description: t("lead", { year: SITE_CONFIG.foundedYear }),
    path: `/${slugFor("about", locale)}`,
  });
}

/**
 * About (corporate) page, built from the approved design (`app/[lang]/about/page.tsx`):
 * hero, section tabs, who we are with the intro film, vision and mission, goals,
 * the president's message and the governing bodies.
 *
 * The brand copy is in the `BrandAbout` messages; the organisation's name and
 * founding year come from `SITE_CONFIG`, and the film from
 * `SITE_CONFIG.introVideo` (empty shows the Al-Aqsa photograph). The design's
 * figures (lifetime and this-year stats) are left out: no dashboard source
 * holds them yet.
 */
export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const [t, tb, tShell] = await Promise.all([
    getTranslations({ locale, namespace: "BrandAbout" }),
    getTranslations({ locale, namespace: "Brand" }),
    getTranslations({ locale, namespace: "Shell" }),
  ]);
  const year = SITE_CONFIG.foundedYear;
  const name = siteName(locale);
  const goals = t.raw("goals") as string[];
  const tabs = (["about", "vision", "goals", "president", "board"] as const).map((id) => ({ id, label: t(`tabs.${id}`) }));

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <PageHero title={t("title")} kicker={name} home={{ href: miaPath("home", locale), label: tb("common.home") }}>
        {t("lead", { year })}
      </PageHero>

      {/* Section tabs */}
      <nav aria-label={t("title")} className="sticky top-[73px] z-30 border-b border-stone-200 bg-stone-50/95 backdrop-blur md:top-[81px]">
        <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 py-2 [scrollbar-width:none]">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <a href={`#${tab.id}`} className="block whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-semibold text-stone-600 hover:bg-teal-100 hover:text-teal-900">
                {tab.label}
              </a>
            </li>
          ))}
          <li>
            <Link href={miaPath("reports", locale)} className="block whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-semibold text-stone-600 hover:bg-teal-100 hover:text-teal-900">
              {t("tabs.reports")}
            </Link>
          </li>
        </ul>
      </nav>

      <section id="about" className="mx-auto grid max-w-7xl scroll-mt-40 gap-12 px-5 pt-14 lg:grid-cols-[1.2fr_1fr]">
        <div className="text-lg leading-9 text-ink/85">
          <p>{t("p1")}</p>
          <h2 className="mt-10 font-kufi text-3xl font-bold text-teal-900">{t("startTitle")}</h2>
          <p className="mt-4">{t("start")}</p>
          <p className="mt-6 font-kufi text-2xl text-accent-600">{tShell("slogan")}</p>
        </div>
        <div className="grid content-start gap-4">
          <p className="font-kufi text-xl font-bold text-teal-900">{t("film")}</p>
          <VideoCard id={localized(SITE_CONFIG.introVideo, locale)} title={name} playLabel={t("play")} fallbackImage={SITE_CONFIG.logo.hero} big />
        </div>
      </section>

      <section id="vision" className="mx-auto grid max-w-7xl scroll-mt-40 gap-6 px-5 pt-20 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-3xl bg-teal-900 p-8 text-white md:p-12">
          <div className="pattern-khatam absolute inset-0 opacity-15" />
          <GivingWaves className="pointer-events-none absolute -bottom-8 end-[-30px] h-72 w-auto" opacity={0.2} rings={7} palette={WAVES_DARK} />
          <div className="relative">
            <p className="brand-tag !bg-white/15 ring-1 ring-white/20">{t("vision")}</p>
            <p className="mt-5 font-kufi text-xl leading-[1.9] md:text-2xl">{t("visionText")}</p>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white p-8 md:p-12">
          <GivingWaves className="pointer-events-none absolute -bottom-8 end-[-30px] h-72 w-auto" opacity={0.12} rings={7} palette={WAVES_LIGHT} />
          <div className="relative">
            <p className="brand-tag">{t("mission")}</p>
            <p className="mt-5 font-kufi text-xl leading-[1.9] text-teal-900 md:text-2xl">{t("missionText", { year })}</p>
          </div>
        </div>
      </section>

      <section id="goals" className="mx-auto max-w-7xl scroll-mt-40 px-5 pt-20">
        <h2 className="mb-6 font-kufi text-3xl font-bold text-teal-900 md:text-4xl">{t("goalsT")}</h2>
        <ol className="grid gap-4 md:grid-cols-2">
          {goals.map((g, i) => (
            <li key={g} className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-6">
              <span className="num grid h-12 w-12 shrink-0 place-items-center rounded-b-md rounded-t-full bg-accent-100 text-xl font-bold text-accent-700">{i + 1}</span>
              <p className="leading-8">{g}</p>
            </li>
          ))}
        </ol>
        {/* The design's "this year: {p} projects and {b} beneficiaries" line is left out: no dashboard source holds those figures. */}
        <div className="mt-12 flex justify-end">
          <Link href={miaPath("projects", locale)} className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent-500 px-6 py-2.5 text-center font-bold leading-snug text-white hover:bg-accent-600">
            {t("contribute")} <IconArrow size={18} />
          </Link>
        </div>
      </section>

      {/* The president's message */}
      <section id="president" className="mx-auto max-w-7xl scroll-mt-40 px-5 pt-20">
        <div className="relative grid items-center gap-10 overflow-hidden rounded-3xl bg-accent-700 p-8 text-white md:grid-cols-[300px_1fr] md:p-14">
          <div className="pattern-khatam pointer-events-none absolute inset-0 opacity-10" />
          <figure className="relative mx-auto w-full max-w-[300px]">
            {/* Placeholder portrait, as in the design, until the president's photograph is supplied. */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-b-2xl rounded-t-[150px] bg-gradient-to-b from-teal-500 to-teal-900 ring-4 ring-white/20">
              <GivingWaves className="absolute -bottom-6 left-1/2 h-56 -translate-x-1/2" opacity={0.35} rings={6} palette={WAVES_DARK} />
              <svg viewBox="0 0 120 150" className="absolute inset-x-0 bottom-0 mx-auto h-[78%] text-white/85" aria-hidden="true">
                <circle cx="60" cy="48" r="26" fill="currentColor" />
                <path d="M8 150c0-34 23-58 52-58s52 24 52 58Z" fill="currentColor" />
              </svg>
            </div>
            <figcaption className="mt-4 text-center">
              <p className="font-kufi text-2xl font-bold">{t("presName")}</p>
              <p className="text-sm text-accent-100">{t("presRole")}</p>
            </figcaption>
          </figure>
          <div className="relative">
            <p className="brand-tag !bg-white/15 ring-1 ring-white/20">{t("tabs.president")}</p>
            <svg viewBox="0 0 48 36" className="mt-6 h-10 w-12 text-accent-300" fill="currentColor" aria-hidden="true">
              <path d="M0 36V20C0 8 7 1 19 0v7c-6 1-9 5-9 11h9v18Zm29 0V20c0-12 7-19 19-20v7c-6 1-9 5-9 11h9v18Z" />
            </svg>
            <blockquote className="mt-4 font-kufi text-xl leading-[2] md:text-2xl">{t("presText", { year })}</blockquote>
            <p className="mt-6 font-kufi text-xl text-accent-100">{tShell("slogan")}</p>
          </div>
        </div>
      </section>

      {/* Governing bodies */}
      <section id="board" className="mx-auto max-w-7xl scroll-mt-40 px-5 pt-20">
        <h2 className="font-kufi text-3xl font-bold text-teal-900 md:text-4xl">{t("tabs.board")}</h2>
        <p className="mt-3 max-w-3xl leading-8 text-stone-600">{t("boardNote")}</p>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {BODIES.map((k, i) => (
            <li key={k} className="relative rounded-2xl border border-stone-200 bg-white p-6 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-b-lg rounded-t-full bg-teal-100 font-kufi text-xl font-bold text-teal-700">{i + 1}</span>
              <p className="mt-4 font-kufi text-xl font-bold text-teal-900">{t(`bodies.${k}`)}</p>
            </li>
          ))}
        </ol>
      </section>
    </MinbarMessages>
  );
}
