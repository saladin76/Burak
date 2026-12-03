import { Suspense } from "react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { miaPath } from "@/lib/minbar/routes";
import { forClient, type BrandProject } from "@/lib/minbar/brand-projects";
import type { MinbarProjectUpdate } from "@/lib/minbar/projects";
import { PublicRichText } from "@/components/content/PublicRichText";
import PageHero from "./PageHero";
import HowItArrives from "./HowItArrives";
import QuickDonate from "./QuickDonate";
import ProjectCard, { ProjectCover, Progress } from "./ProjectCard";
import { IconBank, IconGift, IconRepeat, IconShield } from "./Icons";

/**
 * Project page from the approved design (`app/[lang]/projects/[slug]/page.tsx`):
 * hero with the cover photo, the large cover, progress, the description as
 * written in the dashboard, three promises, the bank-transfer link, "how your
 * gift arrives", the sticky quick-donate form and related projects.
 *
 * Kept from the previous page because emails link to it: the project updates
 * (`#updates`), shown only when the campaign has any.
 */
export default async function ProjectDetail({
  project: p,
  related,
  updates,
  locale,
}: {
  project: BrandProject;
  related: BrandProject[];
  updates: MinbarProjectUpdate[];
  locale: string;
}) {
  const t = await getTranslations({ locale, namespace: "Brand" });
  const tProjects = await getTranslations({ locale, namespace: "projects" });
  const kicker = [p.regionKey ? t(`prog.${p.regionKey}.t`) : p.regionLabel, p.kindLabel].filter(Boolean).join(" · ");
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "long" });
  const features = [
    { icon: <IconShield size={24} />, t: t("projectsPage.f1t"), d: t("projectsPage.f1d") },
    { icon: <IconRepeat size={24} />, t: p.monthly ? t("projectsPage.f2t") : t("projectsPage.f2tOnce"), d: t("projectsPage.f2d") },
    { icon: <IconGift size={24} />, t: t("projectsPage.f3t"), d: t("projectsPage.f3d") },
  ];

  return (
    <>
      <PageHero
        title={p.title}
        kicker={kicker || undefined}
        image={p.image}
        home={{ href: miaPath("home", locale), label: t("common.home") }}
        crumbs={[{ href: miaPath("projects", locale), label: t("projectsPage.title") }]}
      >
        {p.summary}
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 pt-12 lg:grid-cols-[1fr_440px]">
        <div className="min-w-0">
          <div className="group overflow-hidden rounded-2xl border border-stone-200">
            <ProjectCover p={forClient(p)} tall />
          </div>
          <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 md:p-8">
            <Progress p={forClient(p)} />
            <h2 className="font-kufi text-2xl font-bold text-teal-900">{t("projectsPage.about")}</h2>
            <div className="mt-4 grid gap-4 text-lg leading-9 text-ink/85 [&_a]:text-teal-700 [&_a]:underline [&_h2]:font-kufi [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-teal-900 [&_h3]:font-kufi [&_h3]:font-bold [&_h3]:text-teal-900 [&_li]:ms-5 [&_ol]:list-decimal [&_ul]:list-disc">
              {p.richBody?.length ? (
                <PublicRichText nodes={p.richBody} />
              ) : p.body.length ? (
                p.body.map((block, i) =>
                  block.kind === "h2" ? (
                    <h2 key={i}>{block.text}</h2>
                  ) : block.kind === "li" ? (
                    <ul key={i}>
                      <li>{block.text}</li>
                    </ul>
                  ) : (
                    <p key={i}>{block.text}</p>
                  ),
                )
              ) : (
                <p>{p.summary}</p>
              )}
            </div>
            <hr className="my-8 border-stone-200" />
            <div className="grid gap-4 sm:grid-cols-3">
              {features.map((f) => (
                <div key={f.t} className="rounded-2xl bg-stone-100 p-4">
                  <span className="text-teal-700">{f.icon}</span>
                  <p className="mt-2 font-bold text-teal-900">{f.t}</p>
                  <p className="text-sm text-stone-600">{f.d}</p>
                </div>
              ))}
            </div>
            <Link href={miaPath("bankAccounts", locale)} className="mt-6 inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-900">
              <IconBank size={20} /> {t("projectsPage.bankQ")}
            </Link>
          </div>
          <div className="mt-6">
            <HowItArrives title={t("ui.howT")} steps={[t("ui.how1"), t("ui.how2"), t("ui.how3")]} />
          </div>
          {updates.length > 0 && (
            <section id="updates" className="mt-6 scroll-mt-32 rounded-2xl border border-stone-200 bg-white p-6 md:p-8">
              <h2 className="mb-6 font-kufi text-2xl font-bold text-teal-900">{tProjects("tabUpdates")}</h2>
              <ol className="grid gap-6">
                {updates.map((u) => (
                  <li key={u.id} className="grid gap-3 border-s-4 border-teal-400 ps-4">
                    <time dateTime={u.createdAt} className="text-sm font-semibold text-teal-600">
                      {date.format(new Date(u.createdAt))}
                    </time>
                    {u.title && <h3 className="font-kufi text-xl font-bold text-teal-900">{u.title}</h3>}
                    {u.image && (
                      // eslint-disable-next-line @next/next/no-img-element -- CMS photograph
                      <img src={u.image} alt="" loading="lazy" className="w-full rounded-xl object-cover" />
                    )}
                    {u.text && <p className="whitespace-pre-line leading-8 text-stone-600">{u.text}</p>}
                    {u.videoUrl && (
                      <a href={u.videoUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-700 underline-offset-4 hover:underline">
                        {u.videoUrl}
                      </a>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Suspense>
            <QuickDonate projects={[forClient(p)]} initial={forClient(p)} lockProject />
          </Suspense>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-20">
          <h2 className="mb-8 font-kufi text-3xl font-bold text-teal-900">{t("projectsPage.related")}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <ProjectCard key={r.id} p={forClient(r)} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
