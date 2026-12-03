import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import { miaPath, slugFor } from "@/lib/minbar/routes";
import { forClient } from "@/lib/minbar/brand-projects";
import { getLampsCampaign } from "@/lib/minbar/brand-campaigns";
import { listFaqs } from "@/lib/minbar/cms";
import { SITE_COLORS as C } from "@/lib/site-config";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import LampsBuilder from "@/components/brand/LampsBuilder";
import { GivingRings, Khatam } from "@/components/brand/Motifs";
import { IconArrow, KindIcon } from "@/components/brand/Icons";

interface Props {
  params: Promise<{ locale: string }>;
}

const NAMESPACES = ["BrandLamps", "Brand", "ProjectShares"] as const;
const DROPS = [60, 120, 80, 170, 100, 210, 130, 230, 140, 200, 110, 180, 90, 140, 70];
const WHERE_ICONS = ["aqsa", "rebuild", "water"] as const;
const RINGS = [C.tile, C.waves[3], C.waves[4], C.tile, C.waves[3], C.waves[4], C.ramps.teal[100]];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "BrandLamps" });
  return buildManagedPageMetadata("lamps", locale, { title: t("title"), description: t("text"), path: `/${slugFor("lamps", locale)}` });
}

/**
 * Lamps of Al-Aqsa, built from the approved design (`app/[lang]/lamps/page.tsx`):
 * hanging-lamps hero, the lamp builder on the lamps campaign
 * (`lib/minbar/brand-campaigns.ts`), where the gift goes, and the FAQ the
 * dashboard files under the `lamps` page. Without the campaign the builder hides.
 */
export default async function LampsPage({ params }: Props) {
  const { locale } = await params;
  const [t, campaign, faqs] = await Promise.all([getTranslations({ locale, namespace: "BrandLamps" }), getLampsCampaign(locale), listFaqs(locale).catch(() => [])]);
  const where = t.raw("where") as { t: string; d: string }[];
  const faq = faqs.filter((f) => f.page === "lamps");

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <section data-hero className="relative overflow-hidden bg-night text-white">
        <div className="pattern-khatam absolute inset-0 opacity-[.07]" />
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(50% 55% at 50% 30%, rgba(235,205,122,.25), transparent 70%)" }} />
        <GivingRings className="pointer-events-none absolute -bottom-[60%] left-1/2 w-[1100px] -translate-x-1/2" opacity={0.22} palette={RINGS} />
        <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto flex max-w-7xl justify-between px-5" aria-hidden="true">
          {DROPS.map((d, i) => (
            <span key={i} className={`flex flex-col items-center ${i % 3 === 1 ? "hidden md:flex" : "flex"}`}>
              <span className="w-px bg-brass/50" style={{ height: d }} />
              <span className="twinkle h-12 w-8 rounded-b-full rounded-t-lg border border-brass bg-flame shadow-[0_0_30px_rgba(235,205,122,.9)]" style={{ animationDelay: `${i * 0.35}s` }} />
            </span>
          ))}
        </div>
        <div className="relative mx-auto max-w-4xl px-5 pb-24 pt-72 text-center">
          <p className="rise inline-flex items-center gap-2 rounded-full border border-accent-300/40 bg-white/5 px-4 py-2 text-sm font-semibold text-accent-300">
            <Khatam className="h-4 w-4" color={C.waves[4]} /> {t("kicker")}
          </p>
          <h1 className="rise-2 mt-6 font-kufi text-6xl font-bold text-accent-300 md:text-8xl">{t("title")}</h1>
          <p className="rise-2 mt-6 font-naskh text-2xl leading-[1.9] text-teal-50 md:text-3xl">{t("hadith")}</p>
          <p className="rise-3 mx-auto mt-6 max-w-2xl text-lg leading-9 text-teal-200/90">{t("text")}</p>
          {campaign && (
            <a href="#light" className="rise-3 mt-8 inline-flex h-14 items-center gap-2 rounded-lg bg-accent-500 px-8 text-lg font-bold text-white shadow-[0_0_50px_-6px_rgba(0,125,165,.9)] hover:bg-accent-600">
              {t("cta")} <IconArrow size={20} />
            </a>
          )}
        </div>
      </section>

      {campaign && (
        <section id="light" className="mx-auto max-w-7xl scroll-mt-28 px-5 pt-16">
          <LampsBuilder project={forClient(campaign)} />
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 pt-20">
        <h2 className="text-center font-kufi text-3xl font-bold text-teal-900 md:text-4xl">{t("whereT")}</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {where.map((w, i) => (
            <div key={w.t} className="rounded-2xl border border-stone-200 bg-white p-7 text-start">
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-accent-500 text-white">
                <KindIcon kind={WHERE_ICONS[i] ?? "aqsa"} size={26} />
              </span>
              <h3 className="mt-4 font-kufi text-xl font-bold text-teal-900">{w.t}</h3>
              <p className="mt-2 leading-8 text-stone-600">{w.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 pt-20">
        {faq.length > 0 && (
          <>
            <h2 className="mb-6 font-kufi text-3xl font-bold text-teal-900">{t("faqT")}</h2>
            <div className="grid gap-3">
              {faq.map((x) => (
                <details key={x.id} className="rounded-2xl border border-stone-200 bg-white p-5 open:border-teal-500">
                  <summary className="cursor-pointer list-none font-bold text-teal-900">{x.question}</summary>
                  <p className="mt-3 whitespace-pre-line leading-8 text-stone-600">{x.answer}</p>
                </details>
              ))}
            </div>
          </>
        )}
        <div className="mt-10 text-center">
          <Link href={`${miaPath("projects", locale)}?region=quds`} className="inline-flex items-center gap-2 font-bold text-teal-700 hover:underline">
            {t("qudsProjects")} <IconArrow size={18} />
          </Link>
        </div>
      </section>
    </MinbarMessages>
  );
}
