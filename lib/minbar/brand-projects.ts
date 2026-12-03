import "server-only";
import { prisma } from "@/lib/prisma";
import { PAID_DONATION_FILTER } from "@/lib/dashboard/donation-usd-revenue";
import { listProjects, type MinbarProject } from "./projects";
import { readProjectFilterRegistry } from "./project-filters";

/**
 * The project view model behind the design's cards, explorer, quick-donate and
 * region-giving blocks (`../Burak-design` → `lib/data.ts` → `Project`), built from
 * the live campaigns. Nothing here is hardcoded design data:
 *
 * - region: the design splits projects into Al-Quds and Gaza (Gaza & Palestine).
 *   It comes from the campaign's region category, by the CMS's slug convention
 *   (`region-al-quds`, `region-al-aqsa` → quds; `region-gaza`, `region-palestine` → gaza),
 *   the same identities the catalogue navigation matches.
 * - kind: the design's cause icons. It comes from a category whose slug names
 *   the cause (`type-food`, `food`, …); its label is the category's own name.
 * - zakat: the campaign sits in the category bound to the zakat page template.
 * - donors: paid donation items on the campaign.
 * - urgent: an active urgent banner (dashboard) points at the campaign.
 * - featured: the dashboard gave the campaign a priority.
 * - monthly: the campaign recommends monthly giving (dashboard setting).
 */

export const BRAND_KINDS = ["aqsa", "winter", "food", "water", "quran", "education", "zakat", "medical", "rebuild", "support"] as const;
export type BrandKind = (typeof BRAND_KINDS)[number];
export type BrandRegion = "quds" | "gaza";

const REGION_SLUGS: Record<BrandRegion, readonly string[]> = {
  quds: ["region-al-quds", "region-al-aqsa", "region-quds", "quds", "al-quds", "al-aqsa"],
  gaza: ["region-gaza", "region-palestine", "gaza", "palestine"],
};

export interface BrandProject extends MinbarProject {
  /** Plain-text summary for cards (first ~240 characters of the description). */
  summary: string;
  regionKey: BrandRegion | null;
  kind: BrandKind | null;
  /** The cause category's name in the visitor's locale. */
  kindLabel: string | null;
  donors: number;
  monthly: boolean;
  urgent: boolean;
  featured: boolean;
  zakat: boolean;
}

const summaryOf = (text: string) => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 240) return clean;
  const cut = clean.slice(0, 240);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), 180))}…`;
};

const kindOfSlug = (slug: string): BrandKind | null => {
  const s = slug.toLowerCase().replace(/^type-/, "");
  return BRAND_KINDS.find((k) => s === k || s.startsWith(`${k}-`)) ?? null;
};

async function donorCounts(ids: string[]): Promise<Map<string, number>> {
  if (!ids.length) return new Map();
  try {
    const rows = await prisma.donationItem.groupBy({
      by: ["campaignId"],
      where: { campaignId: { in: ids }, donation: PAID_DONATION_FILTER },
      _count: { _all: true },
    });
    return new Map(rows.map((r) => [String(r.campaignId), r._count._all]));
  } catch (err) {
    console.error("brand-projects donorCounts failed:", err);
    return new Map();
  }
}

async function urgentCampaigns(ids: string[]): Promise<Set<string>> {
  if (!ids.length) return new Set();
  try {
    const now = new Date();
    const rows = await prisma.urgentBanner.findMany({
      where: { isActive: true, campaignId: { in: ids } },
      select: { campaignId: true, startsAt: true, endsAt: true },
    });
    return new Set(
      rows
        .filter((r) => (!r.startsAt || r.startsAt <= now) && (!r.endsAt || r.endsAt >= now))
        .map((r) => String(r.campaignId)),
    );
  } catch (err) {
    console.error("brand-projects urgentCampaigns failed:", err);
    return new Set();
  }
}

async function zakatCategoryIds(): Promise<Set<string>> {
  try {
    const rows = await prisma.category.findMany({ where: { pageTemplate: "zakat" }, select: { id: true } });
    return new Set(rows.map((r) => r.id));
  } catch {
    return new Set();
  }
}

/** Decorate live campaigns with what the design's components show. */
export async function toBrandProjects(projects: MinbarProject[], locale: string): Promise<BrandProject[]> {
  const ids = projects.map((p) => p.id);
  const [registry, donors, urgent, zakatIds] = await Promise.all([
    readProjectFilterRegistry(locale, projects).catch(() => ({ items: [] as Awaited<ReturnType<typeof readProjectFilterRegistry>>["items"] })),
    donorCounts(ids),
    urgentCampaigns(ids),
    zakatCategoryIds(),
  ]);

  const regionOf = new Map<string, BrandRegion>();
  const kindOf = new Map<string, { kind: BrandKind; label: string }>();
  for (const item of registry.items) {
    if (item.kind !== "category") continue;
    const slugs = [item.baseSlug || item.slug, ...(item.previousSlugs ?? [])].filter(Boolean) as string[];
    const region = (Object.keys(REGION_SLUGS) as BrandRegion[]).find((r) => slugs.some((s) => REGION_SLUGS[r].includes(s)));
    const kind = slugs.map(kindOfSlug).find(Boolean) ?? null;
    for (const id of item.projectIds ?? []) {
      if (region && !regionOf.has(id)) regionOf.set(id, region);
      if (kind && !kindOf.has(id)) kindOf.set(id, { kind, label: item.name });
    }
  }

  return projects.map((p) => {
    const zakat = p.categories.some((c) => zakatIds.has(c.id)) || kindOf.get(p.id)?.kind === "zakat";
    const kind = kindOf.get(p.id) ?? (zakat ? { kind: "zakat" as const, label: p.regionLabel ?? "" } : null);
    return {
      ...p,
      body: [],
      richBody: undefined,
      summary: summaryOf(p.text),
      regionKey: regionOf.get(p.id) ?? null,
      kind: kind?.kind ?? null,
      kindLabel: kind?.label || null,
      donors: donors.get(p.id) ?? 0,
      monthly: p.recommendedFrequency === "monthly",
      urgent: urgent.has(p.id),
      featured: p.priority != null,
      zakat,
    };
  });
}

/** Every published campaign, as the design's project model. */
export async function listBrandProjects(locale: string): Promise<BrandProject[]> {
  return toBrandProjects(await listProjects(locale), locale);
}

/** Keep client payloads light: lists never need the full description. */
export const forClient = (p: BrandProject): BrandProject => ({ ...p, text: "", body: [], richBody: undefined });
