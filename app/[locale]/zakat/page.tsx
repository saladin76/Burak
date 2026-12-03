import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { miaPath, slugFor } from "@/lib/minbar/routes";
import { forClient, listBrandProjects } from "@/lib/minbar/brand-projects";
import { listFaqs } from "@/lib/minbar/cms";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import ImmersiveHero from "@/components/brand/ImmersiveHero";
import RegionGive from "@/components/brand/RegionGive";
import ZakatCalculator from "@/components/brand/ZakatCalculator";
import OneOfForty from "@/components/brand/OneOfForty";
import Faq from "@/components/brand/Faq";
import Reveal from "@/components/brand/Reveal";
import { AsnafStar, Marquee, ZakatGauge } from "@/components/brand/Fx";
import { GivingRings } from "@/components/brand/Motifs";
import { SITE_COLORS as C } from "@/lib/site-config";

interface Props {
  params: Promise<{ locale: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["Brand", "ProjectShares"] as const;
const RINGS = [C.waves[4], C.waves[5], C.waves[3], C.waves[6], C.waves[4], C.waves[5], C.waves[3]];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Brand" });
  return buildManagedPageMetadata("zakatCalculator", locale, {
    title: t("prog.z.title"),
    description: t("prog.z.text"),
    path: `/${slugFor("zakatCalculator", locale)}`,
  });
}

/**
 * Zakat page, built from the approved design (`app/[lang]/zakat/page.tsx`):
 * immersive hero with the 2.5% gauge, the eight categories marquee, region
 * giving over the zakat campaigns (the category bound to the zakat page
 * template), the eight categories of zakat, the calculator, and the FAQ the
 * dashboard files under the `zakat` page.
 *
 * The calculator takes gold and silver prices from the donor: there is no
 * daily price integration, and the page never shows a nisab from an invented rate.
 */
export default async function ZakatPage({ params }: Props) {
  const { locale } = await params;
  const [t, projects, faqs] = await Promise.all([
    getTranslations({ locale, namespace: "Brand" }),
    listBrandProjects(locale),
    listFaqs(locale).catch(() => []),
  ]);
  const zakat = projects.filter((p) => p.zakat).map(forClient);
  const asnaf = t.raw("prog.z.asnaf") as string[];

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <ImmersiveHero
        home={{ href: miaPath("home", locale), label: t("common.home") }}
        kicker={t("prog.z.kicker")}
        title={t("prog.z.title")}
        text={t("prog.z.text")}
        quote={t("prog.z.ayah")}
        quoteSrc={t("prog.z.ayahSrc")}
        cta={{ href: "#give", label: t("prog.giveOnce") }}
        cta2={{ href: "#calculator", label: t("prog.z.calcCta") }}
        visual={<ZakatGauge label={t("prog.z.gaugeL")} sub={t("prog.z.gaugeS")} />}
      />

      <div className="relative z-10 -mt-px bg-accent-500 py-4 text-white">
        <Marquee className="font-kufi text-lg font-bold" items={asnaf.map((a) => <span key={a}>{a}</span>)} />
      </div>

      <section className="mx-auto max-w-7xl px-5 pt-14">
        <RegionGive mode="zakat" projects={zakat} />
      </section>

      <section className="relative mt-24 overflow-hidden bg-gradient-to-b from-white to-teal-100 py-20">
        <GivingRings live className="pointer-events-none absolute -start-40 -top-40 w-[620px]" rings={7} opacity={0.25} palette={RINGS} />
        <div className="relative mx-auto max-w-7xl px-5">
          <Reveal>
            <h2 className="text-center font-kufi text-3xl font-extrabold text-teal-900 md:text-[42px]">{t("prog.z.asnafT")}</h2>
            <p className="mt-2 text-center text-sm text-stone-600">{t("prog.z.asnafSrc")}</p>
          </Reveal>
          <div className="mt-10">
            <AsnafStar items={asnaf} center={t("prog.z.asnafCenter")} />
          </div>
        </div>
      </section>

      <section id="calculator" className="mx-auto max-w-7xl scroll-mt-28 px-5 pt-24">
        <div className="mb-8 grid items-end gap-8 lg:grid-cols-[1fr_360px]">
          <Reveal className="max-w-2xl">
            <p className="brand-tag mb-3">{t("zakat.title")}</p>
            <h2 className="font-kufi text-3xl font-extrabold text-teal-900 md:text-[42px]">{t("prog.z.calcT")}</h2>
            <p className="mt-2 text-lg leading-8 text-stone-600">{t("prog.z.calcD")}</p>
          </Reveal>
          <OneOfForty title={t("ui.oneOf40T")} rest={t("ui.oneOf40A")} due={t("ui.oneOf40B")} />
        </div>
        <ZakatCalculator />
      </section>

      <Faq title={t("faqT")} items={faqs.filter((f) => f.page === "zakat").map((f) => ({ id: f.id, q: f.question, a: f.answer }))} />
    </MinbarMessages>
  );
}
