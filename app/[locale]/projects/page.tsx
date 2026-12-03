import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import { LOCALE_SEO } from "@/lib/seo";
import type { Locale } from "@/lib/seo";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { listBrandProjects, forClient } from "@/lib/minbar/brand-projects";
import { miaPath, slugFor } from "@/lib/minbar/routes";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import PageHero from "@/components/brand/PageHero";
import ProjectsExplorer from "@/components/brand/ProjectsExplorer";
import PageBanners from "@/components/minbar/banners/PageBanners";

interface Props {
  params: Promise<{ locale: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["Brand", "projects", "CardGive", "ProjectShares"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const seo = LOCALE_SEO[locale as Locale] ?? LOCALE_SEO.en;
  return buildManagedPageMetadata("projects", locale, {
    title: seo.campaigns.title,
    description: seo.campaigns.description,
    path: `/${slugFor("projects", locale)}`,
    keywords: seo.keywords,
  });
}

/**
 * Projects catalogue, built from the approved design (`app/[lang]/projects/page.tsx`):
 * the page hero and the project explorer over the live campaigns.
 *
 * Rendered on the server so the full project list is in the first response
 * (this page and its detail pages are indexable).
 */
export default async function Projects({ params }: Props) {
  const { locale } = await params;
  const [projects, t] = await Promise.all([listBrandProjects(locale), getTranslations({ locale, namespace: "Brand" })]);

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <PageBanners locale={locale} page="projects" slot="top" />
      <PageHero title={t("projectsPage.title")} kicker={t("projectsPage.kicker")} home={{ href: miaPath("home", locale), label: t("common.home") }}>
        {t("projectsPage.text")}
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 pt-10">
        <Suspense>
          <ProjectsExplorer projects={projects.map(forClient)} />
        </Suspense>
      </section>
      <PageBanners locale={locale} page="projects" slot="bottom" />
    </MinbarMessages>
  );
}
