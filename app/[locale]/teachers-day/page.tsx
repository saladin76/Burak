import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import { slugFor } from "@/lib/minbar/routes";
import { forClient } from "@/lib/minbar/brand-projects";
import { listEducationCampaigns } from "@/lib/minbar/brand-campaigns";
import { SITE_COLORS as C } from "@/lib/site-config";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import TeacherGift from "@/components/brand/TeacherGift";
import { GivingRings, Khatam } from "@/components/brand/Motifs";
import { KindIcon } from "@/components/brand/Icons";

interface Props {
  params: Promise<{ locale: string }>;
}

const NAMESPACES = ["BrandTeach", "Brand", "ProjectShares"] as const;
const RINGS = [C.waves[1], C.tile, C.waves[3], C.waves[4], C.waves[5], C.waves[6], C.white];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "BrandTeach" });
  return buildManagedPageMetadata("teachersDay", locale, { title: t("navLabel"), description: t("text"), path: `/${slugFor("teachersDay", locale)}` });
}

/**
 * Teachers' Day, built from the approved design (`app/[lang]/teachers-day/page.tsx`):
 * hero with the hadith, three steps, and the teacher gift form over the live
 * education campaigns (`lib/minbar/brand-campaigns.ts`). Without one, the form hides.
 */
export default async function TeachersDayPage({ params }: Props) {
  const { locale } = await params;
  const [t, projects] = await Promise.all([getTranslations({ locale, namespace: "BrandTeach" }), listEducationCampaigns(locale)]);
  const steps = t.raw("steps") as { t: string; d: string }[];

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <section data-hero className="relative overflow-hidden bg-teal-500 text-white">
        <GivingRings className="pointer-events-none absolute -end-[12%] top-1/2 w-[680px] -translate-y-1/2" opacity={0.45} palette={RINGS} />
        <div className="pattern-khatam absolute inset-0 opacity-10" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-[1.2fr_1fr] lg:py-24">
          <div>
            <p className="rise inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold">
              <Khatam className="h-4 w-4" color={C.waves[4]} /> {t("badge")}
            </p>
            <h1 className="rise-2 mt-6 text-balance font-kufi text-5xl font-bold leading-[1.15] md:text-7xl">{t("title")}</h1>
            <p className="rise-2 mt-3 font-kufi text-2xl text-accent-300 md:text-3xl">{t("sub")}</p>
            <p className="rise-3 mt-6 max-w-2xl text-lg leading-9 text-white">{t("text")}</p>
            {projects.length > 0 && (
              <a href="#gift" className="rise-3 mt-8 inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-accent-500 px-8 py-3 text-center text-lg font-bold leading-snug text-white hover:bg-accent-600">
                {t("cta")}
              </a>
            )}
          </div>
          <figure className="rise-3 relative rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur">
            <span className="absolute -top-6 start-8 grid h-12 w-12 place-items-center rounded-full bg-accent-500 text-white">
              <KindIcon kind="education" size={26} />
            </span>
            <blockquote className="font-naskh text-2xl leading-[2] md:text-[26px]">{t("hadith")}</blockquote>
            <figcaption className="mt-3 text-sm text-white">{t("hadithSrc")}</figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-14">
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.t} className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-5">
              <span className="num grid h-12 w-12 shrink-0 place-items-center rounded-b-md rounded-t-full bg-teal-500 text-xl font-bold text-white">{i + 1}</span>
              <span>
                <b className="block font-kufi text-lg text-teal-900">{s.t}</b>
                <span className="text-stone-600">{s.d}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {projects.length > 0 && (
        <section id="gift" className="mx-auto max-w-7xl scroll-mt-28 px-5">
          <TeacherGift projects={projects.map(forClient)} />
        </section>
      )}
    </MinbarMessages>
  );
}
