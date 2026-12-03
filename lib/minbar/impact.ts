import "server-only";
import { prisma } from "@/lib/prisma";
import { PAID_DONATION_FILTER } from "@/lib/dashboard/donation-usd-revenue";
import type { MinbarProject } from "./projects";
import { toBrandProjects, type BrandKind, type BrandRegion } from "./brand-projects";

/**
 * The reports page's money figures (docs/PORT_PLAN.md, decision 7), computed
 * from confirmed donations: paid, settled donation items (`PAID_DONATION_FILTER`)
 * summed in US dollars per campaign, then grouped by the design's region and
 * cause through the same category conventions as the project cards
 * (`toBrandProjects`). Every campaign that received money counts, published
 * or not, so an ended campaign still shows in its cause and region.
 *
 * Figures that are not in donation data (beneficiaries, items delivered) are
 * not here: they belong to the reports CMS.
 */

export interface ImpactTotals {
  usd: number;
  donations: number;
  projects: number;
}

export interface ImpactFigures {
  allTime: ImpactTotals;
  thisYear: ImpactTotals;
  byKind: Array<{ kind: BrandKind; label: string; usd: number }>;
  byRegion: Array<{ region: BrandRegion; usd: number }>;
}

async function campaignSums(since?: Date) {
  const donation = since ? { ...PAID_DONATION_FILTER, paidAt: { gte: since } } : PAID_DONATION_FILTER;
  const [items, donations] = await Promise.all([
    prisma.donationItem.groupBy({ by: ["campaignId"], where: { donation }, _sum: { amountUSD: true } }),
    prisma.donation.count({ where: donation }),
  ]);
  return { items: items.map((r) => ({ id: String(r.campaignId), usd: r._sum.amountUSD ?? 0 })), donations };
}

const totals = (sums: Awaited<ReturnType<typeof campaignSums>>): ImpactTotals => ({
  usd: Math.round(sums.items.reduce((a, r) => a + r.usd, 0)),
  donations: sums.donations,
  projects: sums.items.filter((r) => r.usd > 0).length,
});

/** `null` when the figures cannot be read; the page then hides those sections. */
export async function readImpactFigures(locale: string): Promise<ImpactFigures | null> {
  try {
    const yearStart = new Date(Date.UTC(new Date().getUTCFullYear(), 0, 1));
    const [all, year] = await Promise.all([campaignSums(), campaignSums(yearStart)]);

    const ids = all.items.filter((r) => r.usd > 0).map((r) => r.id);
    const campaigns = ids.length
      ? await prisma.campaign.findMany({ where: { id: { in: ids } }, select: { id: true, categoryIds: true } })
      : [];
    /* `toBrandProjects` reads only the id and categories to place a campaign;
       the rest of the card model is irrelevant to a sum. */
    const stubs = campaigns.map(
      (c) => ({ id: c.id, text: "", categories: c.categoryIds.map((id) => ({ id, slug: null, label: "" })) }) as unknown as MinbarProject,
    );
    const placed = new Map((await toBrandProjects(stubs, locale)).map((p) => [p.id, p]));

    const kinds = new Map<BrandKind, { label: string; usd: number }>();
    const regions = new Map<BrandRegion, number>();
    for (const { id, usd } of all.items) {
      const p = placed.get(id);
      if (!p || usd <= 0) continue;
      if (p.kind) {
        const k = kinds.get(p.kind) ?? { label: p.kindLabel ?? "", usd: 0 };
        k.usd += usd;
        if (!k.label && p.kindLabel) k.label = p.kindLabel;
        kinds.set(p.kind, k);
      }
      if (p.regionKey) regions.set(p.regionKey, (regions.get(p.regionKey) ?? 0) + usd);
    }

    return {
      allTime: totals(all),
      thisYear: totals(year),
      byKind: [...kinds]
        .map(([kind, v]) => ({ kind, label: v.label, usd: Math.round(v.usd) }))
        .filter((k) => k.usd > 0 && k.label)
        .sort((a, b) => b.usd - a.usd),
      byRegion: (["quds", "gaza"] as const).map((region) => ({ region, usd: Math.round(regions.get(region) ?? 0) })).filter((r) => r.usd > 0),
    };
  } catch (err) {
    console.error("readImpactFigures failed:", err);
    return null;
  }
}
