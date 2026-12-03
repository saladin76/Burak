import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { miaPath, slugFor } from "@/lib/minbar/routes";
import { forClient, listBrandProjects } from "@/lib/minbar/brand-projects";
import { listBooklets, listVideos } from "@/lib/minbar/cms";
import { listLandmarkPosts } from "@/lib/minbar/quds-landmarks";
import { SITE_COLORS as C, SITE_CONFIG } from "@/lib/site-config";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import PageHero from "@/components/brand/PageHero";
import ProjectCard from "@/components/brand/ProjectCard";
import Reveal from "@/components/brand/Reveal";
import { DomeOfTheRock, Khatam } from "@/components/brand/Motifs";
import { IconArrow, IconBook, IconPlay, KindIcon } from "@/components/brand/Icons";
import AqsaMap from "@/components/brand/quds/AqsaMap";
import { buildMapSpots } from "@/components/brand/quds/build-spots";

interface Props {
  params: Promise<{ locale: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["Brand", "BrandQuds", "projects", "CardGive", "ProjectShares"] as const;

/** A video belongs to the Quds library when the dashboard tagged its region with Al-Quds / Al-Aqsa. */
const QUDS_VIDEO = /quds|aqsa|jerusalem|القدس|الأقصى|kud[uü]s|aksa/i;
const LIBRARY_LIMIT = 6;

type Fact = { v: string; u: string; d: string };
type Milestone = { y: string; t: string };
type LibraryItem = { key: string; href: string; external?: boolean; title: string; desc: string; icon: "book" | "play" | "map" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "BrandQuds" });
  return buildManagedPageMetadata("quds", locale, {
    title: t("title"),
    description: t("text"),
    path: `/${slugFor("quds", locale)}`,
  });
}

/**
 * Al-Quds page, built from the approved design (`app/[lang]/quds/page.tsx`):
 * hero, Al-Quds at a glance, history with the Isra verse, milestones, the
 * interactive Al-Aqsa map and landmark list, Al-Quds projects, the Jerusalem
 * library and the closing call.
 *
 * Data: landmarks are the published posts of the `quds-landmarks` category
 * (slug = landmark id); projects are the live Al-Quds campaigns; the library
 * lists the dashboard's booklets and Al-Quds videos after the in-page and news
 * links. Fixed copy is in the `BrandQuds` messages.
 */
export default async function QudsPage({ params }: Props) {
  const { locale } = await params;
  const [t, tb, tAbout, projects, posts, booklets, videos] = await Promise.all([
    getTranslations({ locale, namespace: "BrandQuds" }),
    getTranslations({ locale, namespace: "Brand" }),
    getTranslations({ locale, namespace: "BrandAbout" }),
    listBrandProjects(locale),
    listLandmarkPosts(locale),
    listBooklets(locale).catch(() => []),
    listVideos(locale).catch(() => []),
  ]);

  const spots = await buildMapSpots(locale, posts, projects);
  const linked = spots.filter((s) => s.href);
  const qudsProjects = projects.filter((p) => p.regionKey === "quds" && !p.zakat).slice(0, 3).map(forClient);
  const qudsProjectsHref = `${miaPath("projects", locale)}?region=quds`;
  const facts = t.raw("facts") as Fact[];
  const milestones = t.raw("time") as Milestone[];
  const verseTr = t.raw("verseTr") as string;

  const library: LibraryItem[] = [
    { key: "history", href: "#history", title: t("history"), desc: t("lib.historyD"), icon: "book" },
    { key: "landmarks", href: "#landmarks", title: t("landmarks"), desc: t("lib.landmarksD"), icon: "map" },
    { key: "articles", href: miaPath("news", locale), title: t("lib.articles"), desc: t("lib.articlesD"), icon: "book" },
    ...booklets
      .filter((b) => b.fileUrl)
      .slice(0, LIBRARY_LIMIT)
      .map((b): LibraryItem => ({ key: `b-${b.id}`, href: b.fileUrl, external: true, title: b.title, desc: b.author || t("lib.book"), icon: "book" })),
    ...videos
      .filter((v) => QUDS_VIDEO.test(v.regionKey) && (v.url || v.youtubeId))
      .slice(0, LIBRARY_LIMIT)
      .map((v): LibraryItem => ({ key: `v-${v.id}`, href: v.url || `https://www.youtube.com/watch?v=${v.youtubeId}`, external: true, title: v.title, desc: t("lib.video"), icon: "play" })),
  ];

  const libraryIcon = (icon: LibraryItem["icon"]): ReactNode =>
    icon === "play" ? <IconPlay size={26} /> : icon === "map" ? <KindIcon kind="rebuild" size={26} /> : <IconBook size={26} />;

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <PageHero title={t("title")} kicker={t("kicker")} home={{ href: miaPath("home", locale), label: tb("common.home") }}>
        {t("text")}
      </PageHero>

      {/* Al-Quds at a glance */}
      <section className="mx-auto max-w-7xl px-5 pt-14">
        <h2 className="mb-6 font-kufi text-2xl font-bold text-teal-900 md:text-3xl">{t("factsT")}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.d} delay={i * 90}>
              <div className="lift h-full rounded-2xl border border-stone-200 bg-white p-6">
                <p className="font-kufi text-teal-900">
                  <span className="num text-4xl font-extrabold text-accent-500">{f.v}</span> <span className="text-lg font-bold">{f.u}</span>
                </p>
                <p className="mt-3 leading-7 text-stone-600">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="history" className="mx-auto grid max-w-7xl scroll-mt-28 items-center gap-12 px-5 pt-14 lg:grid-cols-2">
        <div>
          <h2 className="mb-5 font-kufi text-3xl font-bold text-teal-900 md:text-4xl">{t("history")}</h2>
          <p className="font-naskh text-2xl leading-[2] text-teal-900" lang="ar" dir="rtl">
            {t("verse")}
          </p>
          {verseTr && <p className="mt-3 italic leading-8 text-stone-600">{verseTr}</p>}
          <p className="mt-5 text-lg leading-9 text-ink/85">{tAbout("p1")}</p>
        </div>
        <figure className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-night">
            <DomeOfTheRock className="absolute inset-x-6 bottom-0 w-[calc(100%-3rem)]" label="" />
            {/* eslint-disable-next-line @next/next/no-img-element -- fixed brand photograph, sized by CSS */}
            <img src={SITE_CONFIG.logo.hero} alt={t("photo")} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_55%]" />
          </div>
          <figcaption className="absolute -bottom-4 start-5 rounded-lg bg-accent-700 px-4 py-2 text-sm font-semibold text-white shadow-lg">{t("photo")}</figcaption>
        </figure>
      </section>

      {/* Milestones */}
      <section className="mt-20 bg-accent-700 py-16 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="font-kufi text-3xl font-bold md:text-4xl">{t("timeT")}</h2>
          <ol className="relative mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {milestones.map((s, i) => (
              <li key={s.y}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="h-full rounded-2xl border border-white/15 bg-white/5 p-6">
                    <span className="inline-flex items-center rounded-md bg-accent-500 px-3 py-1 font-kufi text-sm font-bold">{s.y}</span>
                    <p className="mt-4 leading-8 text-accent-100">{s.t}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="landmarks" className="mx-auto max-w-7xl scroll-mt-28 px-5 pt-20">
        <h2 className="mb-8 font-kufi text-3xl font-bold text-teal-900 md:text-4xl">{t("landmarks")}</h2>
        <AqsaMap spots={spots} />
        {linked.length > 0 && (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {linked.map((l) => (
              <Link key={l.id} href={l.href!} className="group flex gap-5 rounded-2xl border border-stone-200 bg-white p-6 hover:border-teal-500">
                <Khatam className="mt-1 h-8 w-8 shrink-0" color={C.tile} />
                <div>
                  <h3 className="font-kufi text-2xl font-bold text-teal-900">{l.title}</h3>
                  {l.text && <p className="mt-2 line-clamp-2 leading-8 text-stone-600">{l.text}</p>}
                </div>
                <IconArrow size={20} className="ms-auto mt-2 shrink-0 text-teal-500" />
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Our projects in Al-Quds */}
      {qudsProjects.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-kufi text-3xl font-bold text-teal-900 md:text-4xl">{t("projT")}</h2>
              <p className="mt-2 text-lg text-stone-600">{t("projD")}</p>
            </div>
            <Link href={qudsProjectsHref} className="flex h-12 items-center gap-2 rounded-lg border-2 border-accent-700 px-5 font-bold text-accent-700 hover:bg-accent-700 hover:text-white">
              {t("all")} <IconArrow size={18} />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {qudsProjects.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>
        </section>
      )}

      <section id="library" className="mx-auto max-w-7xl scroll-mt-28 px-5 pt-20">
        <h2 className="mb-8 font-kufi text-3xl font-bold text-teal-900 md:text-4xl">{t("library")}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {library.map((it) => {
            const body = (
              <>
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-accent-500 text-white">{libraryIcon(it.icon)}</span>
                <span className="min-w-0">
                  <span className="block font-kufi text-xl font-bold text-teal-900" dir="auto">
                    {it.title}
                  </span>
                  <span className="text-stone-600" dir="auto">
                    {it.desc}
                  </span>
                </span>
                <IconArrow size={20} className="ms-auto shrink-0 text-teal-500" />
              </>
            );
            const cls = "group flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-5 hover:border-teal-500";
            return it.external ? (
              <a key={it.key} href={it.href} target="_blank" rel="noopener noreferrer" className={cls}>
                {body}
              </a>
            ) : (
              <Link key={it.key} href={it.href} className={cls}>
                {body}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-7xl px-5 pt-20">
        <div className="relative isolate overflow-hidden rounded-2xl bg-accent-700 p-8 text-white md:p-12">
          {/* eslint-disable-next-line @next/next/no-img-element -- fixed brand photograph, decorative */}
          <img src={SITE_CONFIG.logo.heroSmall} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-accent-700 via-accent-700/80 to-accent-700/40" />
          <h2 className="font-kufi text-3xl font-extrabold md:text-4xl">{t("ctaT")}</h2>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-accent-100">{t("ctaD")}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={miaPath("lamps", locale)} className="btn-shine flex min-h-14 items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-center text-lg font-bold leading-snug text-accent-700 hover:bg-accent-100">
              {t("cta1")} <IconArrow size={20} />
            </Link>
            <Link href={qudsProjectsHref} className="flex min-h-14 items-center justify-center gap-2 rounded-lg border-2 border-white/60 px-6 py-3 text-center text-lg font-bold leading-snug hover:bg-white/10">
              {t("cta2")}
            </Link>
          </div>
        </div>
      </section>
    </MinbarMessages>
  );
}
