"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { miaPath } from "@/lib/minbar/routes";
import type { BrandKind, BrandProject } from "@/lib/minbar/brand-projects";
import ProjectCard from "./ProjectCard";
import { IconRepeat, IconSearch, KindIcon } from "./Icons";

type Tab = "all" | "quds" | "gaza" | "zakat" | "monthly";
type Sort = "featured" | "urgent" | "goal" | "low";
const SORTS: Sort[] = ["featured", "urgent", "goal", "low"];

const match = (tab: Tab, p: BrandProject) =>
  tab === "all" ? true : tab === "quds" ? p.regionKey === "quds" : tab === "gaza" ? p.regionKey !== "quds" : tab === "zakat" ? p.zakat : tab === "monthly" ? p.monthly : true;

const GridIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
);
const OutIcon = ({ size = 14 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="text-teal-500 rtl:-scale-x-100" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

/**
 * The design's project explorer (`components/ProjectsExplorer.tsx`) over the live
 * campaigns: region tabs (zakat and monthly open their own pages), search, sort,
 * grid or list, and cause chips built from the campaigns' cause categories.
 */
export default function ProjectsExplorer({ projects, limit }: { projects: BrandProject[]; limit?: number }) {
  const t = useTranslations("Brand");
  const locale = useLocale();
  const tabs: { key: Tab; label: string; page?: string }[] = [
    { key: "all", label: t("projectsPage.tabs.all") },
    { key: "quds", label: t("projectsPage.tabs.quds") },
    { key: "gaza", label: t("projectsPage.tabs.gaza") },
    { key: "zakat", label: t("projectsPage.tabs.zakat"), page: miaPath("zakatCalculator", locale) },
    { key: "monthly", label: t("projectsPage.tabs.monthly"), page: miaPath("recurring", locale) },
  ];
  const sp = useSearchParams();
  const initialTab = (sp?.get("region") as Tab | null) ?? "all";
  const [tab, setTab] = useState<Tab>(initialTab === "quds" || initialTab === "gaza" ? initialTab : "all");
  const [kind, setKind] = useState<BrandKind | "">((sp?.get("kind") as BrandKind | null) ?? "");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const [view, setView] = useState<"grid" | "list">("grid");

  const list = useMemo(() => {
    let l = projects.filter((p) => match(tab, p));
    if (kind) l = l.filter((p) => p.kind === kind);
    const s = q.trim().toLocaleLowerCase(locale);
    if (s) l = l.filter((p) => `${p.title} ${p.summary}`.toLocaleLowerCase(locale).includes(s));
    const score = (p: BrandProject) =>
      sort === "urgent"
        ? p.urgent ? 0 : 1
        : sort === "goal"
          ? p.goal && p.raised ? -(p.raised / p.goal) : p.raised ? -0.5 : 1
          : sort === "low"
            ? p.shares ? p.shares.priceUSD : p.cardAmounts[0] ?? Number.MAX_SAFE_INTEGER
            : p.featured ? 0 : p.urgent ? 1 : 2;
    l = [...l].sort((a, b) => score(a) - score(b));
    return limit ? l.slice(0, limit) : l;
  }, [projects, tab, kind, q, limit, locale, sort]);

  const kinds = useMemo(() => {
    const seen = new Map<BrandKind, string>();
    for (const p of projects) if (match(tab, p) && p.kind && p.kindLabel && !seen.has(p.kind)) seen.set(p.kind, p.kindLabel);
    return [...seen.entries()];
  }, [projects, tab]);
  const active = tab !== "all" || !!kind || !!q.trim();
  const reset = () => {
    setTab("all");
    setKind("");
    setQ("");
    setSort("featured");
  };
  const tabIcon: Record<Tab, ReactNode> = {
    all: <GridIcon />,
    quds: <KindIcon kind="aqsa" size={18} />,
    gaza: <KindIcon kind="food" size={18} />,
    zakat: <KindIcon kind="zakat" size={18} />,
    monthly: <IconRepeat size={18} />,
  };

  if (limit)
    return (
      <div>
        <div role="group" aria-label={t("projectsPage.filter")} className="mb-8 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {tabs.map((x) => {
            const cls = `flex h-11 shrink-0 items-center gap-2 rounded-lg px-4 text-[15px] font-semibold transition ${
              tab === x.key ? "bg-teal-500 text-white" : "border border-stone-200 bg-white text-teal-900 hover:border-teal-400"
            }`;
            return x.page ? (
              <Link key={x.key} href={x.page} className={cls}>
                {tabIcon[x.key]} {x.label} <OutIcon size={13} />
              </Link>
            ) : (
              <button key={x.key} type="button" aria-pressed={tab === x.key} onClick={() => setTab(x.key)} className={cls}>
                {tabIcon[x.key]} {x.label}
              </button>
            );
          })}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <ProjectCard key={p.id} p={p} view="grid" />
          ))}
        </div>
      </div>
    );

  return (
    <div>
      <div className="mb-8 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-[0_18px_50px_-35px_rgba(0,61,85,.45)] lg:sticky lg:top-[92px] lg:z-20">
        <div role="group" aria-label={t("projectsPage.filter")} className="flex overflow-x-auto border-b border-stone-200 [scrollbar-width:none]">
          {tabs.map((x) => {
            const n = projects.filter((p) => match(x.key, p)).length;
            const on = tab === x.key;
            const cls = `relative flex h-14 shrink-0 items-center gap-2 whitespace-nowrap px-4 text-[15px] font-semibold transition md:flex-1 md:justify-center lg:px-5 ${
              on ? "text-teal-600" : "text-teal-700 hover:bg-stone-50 hover:text-teal-900"
            }`;
            const inner = (
              <>
                <span className={on ? "text-teal-500" : "text-teal-300"}>{tabIcon[x.key]}</span>
                {x.label}
                {x.page ? <OutIcon /> : <span className={`num rounded px-1.5 py-0.5 text-xs ${on ? "bg-teal-500 text-white" : "bg-stone-100 text-teal-700"}`}>{n}</span>}
                {on && <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-t bg-teal-500" />}
              </>
            );
            return x.page ? (
              <Link key={x.key} href={x.page} className={cls}>
                {inner}
              </Link>
            ) : (
              <button
                key={x.key}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setTab(x.key);
                  setKind("");
                }}
                className={cls}
              >
                {inner}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 p-3">
          <div className="relative min-w-[220px] flex-1">
            <label className="sr-only" htmlFor="q">
              {t("projectsPage.searchPh")}
            </label>
            <IconSearch size={18} className="pointer-events-none absolute inset-y-0 start-3.5 my-auto text-teal-300" />
            <input
              id="q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t("projectsPage.searchPh")}
              className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 pe-4 ps-10 text-[15px] text-teal-900 placeholder:text-teal-300 focus:border-teal-400 focus:bg-white"
            />
          </div>
          <div className="relative">
            <label className="sr-only" htmlFor="sort">
              {t("cards.sort")}
            </label>
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="pointer-events-none absolute inset-y-0 start-3 my-auto text-teal-300" aria-hidden="true">
              <path d="M7 4v16M4 7l3-3 3 3M17 20V4M14 17l3 3 3-3" />
            </svg>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-11 appearance-none rounded-lg border border-stone-200 bg-stone-50 pe-9 ps-9 text-[15px] font-semibold text-teal-900 focus:border-teal-400"
            >
              {SORTS.map((k) => (
                <option key={k} value={k}>
                  {t(`cards.sortOpts.${k}`)}
                </option>
              ))}
            </select>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" className="pointer-events-none absolute inset-y-0 end-3 my-auto text-teal-700" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
          <div className="hidden h-11 items-center rounded-lg border border-stone-200 bg-stone-50 p-1 md:flex" role="group">
            {(["grid", "list"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                aria-label={v === "grid" ? t("cards.grid") : t("cards.list")}
                title={v === "grid" ? t("cards.grid") : t("cards.list")}
                onClick={() => setView(v)}
                className={`grid h-9 w-10 place-items-center rounded-md transition ${view === v ? "bg-white text-teal-600 shadow" : "text-teal-300 hover:text-teal-700"}`}
              >
                {v === "grid" ? (
                  <GridIcon />
                ) : (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                    <path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>

        {kinds.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto border-t border-stone-200 bg-stone-50/60 px-3 py-2.5 [scrollbar-width:none]">
            <span className="shrink-0 pe-1 text-xs font-bold uppercase tracking-wide text-teal-700">{t("cards.filterBy")}</span>
            <button
              type="button"
              onClick={() => setKind("")}
              aria-pressed={!kind}
              className={`h-9 shrink-0 rounded-md px-3 text-sm font-semibold transition ${!kind ? "bg-night text-white" : "bg-white text-teal-700 ring-1 ring-stone-200 hover:ring-teal-400"}`}
            >
              {t("projectsPage.allKinds")}
            </button>
            {kinds.map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setKind(kind === k ? "" : k)}
                aria-pressed={kind === k}
                className={`flex h-9 shrink-0 items-center gap-1.5 rounded-md px-3 text-sm font-semibold transition ${
                  kind === k ? "bg-night text-white" : "bg-white text-teal-700 ring-1 ring-stone-200 hover:ring-teal-400"
                }`}
              >
                <KindIcon kind={k} size={16} /> {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-sm text-stone-600">
          <span className="num font-bold text-teal-900">{list.length}</span> {t("cards.results", { n: "" }).trim()}
        </p>
        {active && (
          <button type="button" onClick={reset} className="flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-night">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
            {t("cards.clear")}
          </button>
        )}
      </div>
      {list.length ? (
        <div className={view === "list" ? "grid gap-5" : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
          {list.map((p) => (
            <ProjectCard key={p.id} p={p} view={view} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-600">
          {t("projectsPage.empty")}
          <button type="button" onClick={reset} className="mt-4 block w-full font-bold text-teal-600">
            {t("cards.clear")}
          </button>
        </div>
      )}
    </div>
  );
}
