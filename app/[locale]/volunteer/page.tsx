import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { miaPath, slugFor } from "@/lib/minbar/routes";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import PageHero from "@/components/brand/PageHero";
import VolunteerForm from "@/components/brand/VolunteerForm";
import { Khatam } from "@/components/brand/Motifs";
import { SITE_COLORS as C } from "@/lib/site-config";

interface Props {
  params: Promise<{ locale: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["Brand", "BrandVolunteer"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "volunteer" });
  return buildManagedPageMetadata("volunteer", locale, {
    title: t("heroTitle"),
    description: t("heroSubtitle"),
    path: `/${slugFor("volunteer", locale)}`,
  });
}

/**
 * Volunteer with us, built from the approved design (`app/[lang]/volunteer/page.tsx`):
 * the page hero, the three perks and the multi-step application, which goes to
 * the dashboard inbox (`POST /api/messages`, subject `VOLUNTEERING`).
 */
export default async function Volunteer({ params }: Props) {
  const { locale } = await params;
  const [t, tb] = await Promise.all([getTranslations({ locale, namespace: "BrandVolunteer" }), getTranslations({ locale, namespace: "Brand" })]);

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <PageHero home={{ href: miaPath("home", locale), label: tb("common.home") }} title={t("heroT")}>
        {t("heroD")}
      </PageHero>
      <section id="form" className="mx-auto max-w-5xl scroll-mt-28 px-5 pt-14">
        <ul className="mb-6 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[15px] font-semibold text-teal-900">
          {(t.raw("perks") as string[]).map((p) => (
            <li key={p} className="flex items-center gap-2">
              <Khatam className="h-5 w-5" color={C.tile} /> {p}
            </li>
          ))}
        </ul>
        <VolunteerForm />
      </section>
    </MinbarMessages>
  );
}
