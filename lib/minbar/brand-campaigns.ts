import "server-only";
import { getProject } from "./projects";
import { listBrandProjects, toBrandProjects, type BrandProject } from "./brand-projects";

/**
 * Campaigns behind the design's brand pages.
 *
 * - Lamps of Al-Aqsa (`/lamps`): one campaign, found by its slug. Configure it
 *   in the dashboard as a shares campaign: the share price is the price of one
 *   lamp, the shares' unit name is "lamp", and its goal is the lamp goal. Shares
 *   sold are lamps lit. A plain amount campaign also works: its smallest amount
 *   is then the price of a lamp.
 * - Teachers' Day (`/teachers-day`): the education campaigns, by cause (the
 *   `education` and `quran` cause categories, see `brand-projects.ts`).
 */
export const LAMPS_CAMPAIGN_SLUG = "qanadeel-al-aqsa";

export async function getLampsCampaign(locale: string): Promise<BrandProject | null> {
  const project = await getProject(LAMPS_CAMPAIGN_SLUG, locale).catch(() => null);
  if (!project) return null;
  const [brand] = await toBrandProjects([project], locale);
  return brand ?? null;
}

export async function listEducationCampaigns(locale: string): Promise<BrandProject[]> {
  const all = await listBrandProjects(locale);
  return all.filter((p) => p.kind === "education" || p.kind === "quran");
}
