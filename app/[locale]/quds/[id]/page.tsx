import type { Metadata } from "next";
import Link from "next/link";
import { cache } from "react";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { buildPageMetadata } from "@/lib/seo";
import { miaPath, slugFor } from "@/lib/minbar/routes";
import { forClient, listBrandProjects } from "@/lib/minbar/brand-projects";
import { getLandmarkPost, listLandmarkPosts } from "@/lib/minbar/quds-landmarks";
import { contentToBlocks } from "@/lib/blog/rich-text";
import { localeDirection } from "@/lib/locales";
import { SITE_COLORS as C } from "@/lib/site-config";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import PageHero from "@/components/brand/PageHero";
import ProjectCard from "@/components/brand/ProjectCard";
import { Khatam } from "@/components/brand/Motifs";
import AqsaMap from "@/components/brand/quds/AqsaMap";
import { buildMapSpots } from "@/components/brand/quds/build-spots";
import { isLandmarkId } from "@/components/brand/quds/landmarks";

interface Props {
  params: Promise<{ locale: string; id: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["Brand", "BrandQuds", "projects", "CardGive", "ProjectShares"] as const;

/* Metadata and the page share one lookup per request. */
const landmarkForRequest = cache((id: string, locale: string) => (isLandmarkId(id) ? getLandmarkPost(id, locale) : Promise.resolve(null)));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, id } = await params;
  const post = await landmarkForRequest(decodeURIComponent(id), locale);
  if (!post) return {};
  return buildPageMetadata(locale, {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    path: `/${slugFor("qudsLandmark", locale)}/${id}`,
    image: post.cover ?? undefined,
    imageAlt: post.imageAlt,
  });
}

/**
 * Landmark page, built from the approved design (`app/[lang]/quds/[id]/page.tsx`):
 * hero, the Al-Aqsa map opened on this landmark, the projects that serve it and
 * the other landmarks.
 *
 * The landmark is the published post with this slug in the `quds-landmarks`
 * category; without one the page is a 404. The post's body (which the design
 * does not have) is shown under the hero, and its related campaigns lead the
 * projects, followed by other live Al-Quds campaigns.
 */
export default async function LandmarkPage({ params }: Props) {
  const { locale, id: rawId } = await params;
  const id = decodeURIComponent(rawId);
  const post = await landmarkForRequest(id, locale);
  if (!post) notFound();

  const [t, tb, projects, posts] = await Promise.all([
    getTranslations({ locale, namespace: "BrandQuds" }),
    getTranslations({ locale, namespace: "Brand" }),
    listBrandProjects(locale),
    listLandmarkPosts(locale),
  ]);

  const spots = await buildMapSpots(locale, posts, projects);
  const main = post.campaignIds.flatMap((cid) => projects.filter((p) => p.id === cid));
  const related = [...main, ...projects.filter((p) => p.regionKey === "quds" && !p.zakat && !main.includes(p))].slice(0, 3).map(forClient);
  const others = spots.filter((s) => s.id !== id && s.href);
  const blocks = contentToBlocks(post.content);
  const contentLocale = post.contentLocale || locale;

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <PageHero
        title={post.title}
        kicker={t("landmarks")}
        image={post.cover}
        home={{ href: miaPath("home", locale), label: tb("common.home") }}
        crumbs={[{ href: miaPath("quds", locale), label: t("title") }]}
      >
        {post.excerpt}
      </PageHero>

      {blocks.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-14">
          <div lang={contentLocale} dir={localeDirection(contentLocale)} className="grid max-w-3xl gap-5 text-lg leading-9 text-ink/85">
            {blocks.map((b, i) =>
              b.kind === "h2" ? (
                <h2 key={i} className="mt-4 font-kufi text-2xl font-bold text-teal-900">
                  {b.text}
                </h2>
              ) : b.kind === "li" ? (
                <p key={i} className="flex gap-3">
                  <Khatam className="mt-3 h-3 w-3 shrink-0" color={C.tile} />
                  <span>{b.text}</span>
                </p>
              ) : (
                <p key={i} className="whitespace-pre-line">
                  {b.text}
                </p>
              )
            )}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 pt-14">
        <AqsaMap spots={spots} initial={id} />
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-16">
          <h2 className="mb-8 font-kufi text-3xl font-bold text-teal-900">{t("related")}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-16">
          <h2 className="mb-6 font-kufi text-2xl font-bold text-teal-900">{t("others")}</h2>
          <div className="flex flex-wrap gap-2">
            {others.map((x) => (
              <Link key={x.id} href={x.href!} className="flex h-11 items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 font-semibold text-teal-900 hover:border-teal-500">
                <Khatam className="h-4 w-4" color={C.tile} /> {x.title}
              </Link>
            ))}
          </div>
        </section>
      )}
    </MinbarMessages>
  );
}
