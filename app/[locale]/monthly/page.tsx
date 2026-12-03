import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { listProjects } from "@/lib/minbar/projects";
import { recurringPageProjects } from "@/lib/minbar/recurring-page-settings";
import { publicRecurringPageSettings } from "@/lib/minbar/recurring-page-settings-service";
import { forClient, toBrandProjects } from "@/lib/minbar/brand-projects";
import { listFaqs } from "@/lib/minbar/cms";
import { miaPath, slugFor } from "@/lib/minbar/routes";
import { SITE_COLORS as C } from "@/lib/site-config";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import PageBanners from "@/components/minbar/banners/PageBanners";
import ImmersiveHero from "@/components/brand/ImmersiveHero";
import RegionGive from "@/components/brand/RegionGive";
import Faq from "@/components/brand/Faq";
import Reveal from "@/components/brand/Reveal";
import { Marquee, MonthsOrbit } from "@/components/brand/Fx";
import { KindIcon } from "@/components/brand/Icons";

interface Props {
  params: Promise<{ locale: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["Brand", "ProjectShares"] as const;
const WHY_ICONS = ["support", "education", "zakat"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Brand" });
  return buildManagedPageMetadata("recurring", locale, {
    title: t("prog.m.title"),
    description: t("prog.m.text"),
    path: `/${slugFor("recurring", locale)}`,
  });
}

/**
 * Monthly giving, built from the approved design (`app/[lang]/monthly/page.tsx`):
 * immersive hero with the months orbit, a marquee of the programmes, region
 * giving, why give monthly, how it works and the FAQ the dashboard files under
 * the `monthly` page. The programmes are the ones the dashboard lists on this
 * page (recurring page settings).
 */
export default async function MonthlyPage({ params }: Props) {
  const { locale } = await params;
  const [t, published, settings, faqs] = await Promise.all([
    getTranslations({ locale, namespace: "Brand" }),
    listProjects(locale),
    publicRecurringPageSettings(),
    listFaqs(locale).catch(() => []),
  ]);
  const monthly = (await toBrandProjects(recurringPageProjects(published, settings), locale)).map(forClient);
  const why = t.raw("prog.m.why") as { t: string; d: string }[];
  const how = t.raw("prog.m.how") as { t: string; d: string }[];

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <PageBanners locale={locale} page="recurring" slot="top" />
      <ImmersiveHero
        home={{ href: miaPath("home", locale), label: t("common.home") }}
        crumbs={[{ href: miaPath("projects", locale), label: t("projectsPage.title") }]}
        kicker={t("prog.m.kicker")}
        title={t("prog.m.title")}
        text={t("prog.m.text")}
        quote={t("prog.m.hadith")}
        quoteSrc={t("prog.m.hadithSrc")}
        cta={{ href: "#give", label: t("prog.m.start") }}
        visual={<MonthsOrbit label={t("prog.m.orbitL")} sub={t("prog.m.orbitS")} />}
      />

      {monthly.length > 0 && (
        <div className="relative z-10 -mt-px bg-accent-500 py-4 text-white">
          <Marquee
            className="font-kufi text-lg font-bold"
            items={monthly.map((p) => (
              <span key={p.id} className="flex items-center gap-2">
                <KindIcon kind={p.kind ?? "support"} size={20} /> {p.title}
              </span>
            ))}
          />
        </div>
      )}

      <section className="mx-auto max-w-7xl px-5 pt-14">
        <RegionGive mode="monthly" projects={monthly} />
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24">
        <Reveal>
          <p className="brand-tag mx-auto mb-4 !flex w-fit">{t("prog.m.kicker")}</p>
          <h2 className="text-center font-kufi text-3xl font-extrabold text-teal-900 md:text-[42px]">{t("prog.m.whyT")}</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {why.map((w, i) => (
            <Reveal key={w.t} delay={i * 120}>
              <div className="lift group relative h-full overflow-hidden rounded-2xl border border-stone-200 bg-white p-7">
                <span className="num pointer-events-none absolute -top-3 end-5 font-kufi text-[96px] font-extrabold leading-none text-accent-100 transition-colors group-hover:text-accent-300/40">{i + 1}</span>
                <span className="relative grid h-12 w-12 place-items-center rounded-lg bg-accent-500 text-white">
                  <KindIcon kind={WHY_ICONS[i] ?? "support"} size={26} />
                </span>
                <h3 className="relative mt-5 font-kufi text-xl font-bold text-teal-900">{w.t}</h3>
                <p className="relative mt-2 leading-8 text-stone-600">{w.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="grain relative mt-24 overflow-hidden bg-accent-700 py-20 text-white">
        <div className="relative mx-auto max-w-7xl px-5">
          <h2 className="text-center font-kufi text-3xl font-extrabold md:text-[42px]">{t("prog.m.howT")}</h2>
          <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
            <svg className="pointer-events-none absolute inset-x-[16%] top-7 hidden h-2 w-[68%] md:block" preserveAspectRatio="none" viewBox="0 0 100 2" aria-hidden="true">
              <line x1="0" y1="1" x2="100" y2="1" stroke={C.tile} strokeWidth="2" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
            </svg>
            {how.map((s, i) => (
              <Reveal key={s.t} delay={i * 150} className="relative text-center">
                <span className="num relative mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-500 font-kufi text-2xl font-extrabold ring-8 ring-accent-700">{i + 1}</span>
                <h3 className="mt-5 font-kufi text-xl font-bold">{s.t}</h3>
                <p className="mx-auto mt-2 max-w-xs leading-8 text-accent-100/90">{s.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Faq title={t("faqT")} items={faqs.filter((f) => f.page === "monthly").map((f) => ({ id: f.id, q: f.question, a: f.answer }))} />
      <PageBanners locale={locale} page="recurring" slot="bottom" />
    </MinbarMessages>
  );
}
