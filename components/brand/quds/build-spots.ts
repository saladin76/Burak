import "server-only";
import { getTranslations } from "next-intl/server";
import { miaPath } from "@/lib/minbar/routes";
import type { BrandProject } from "@/lib/minbar/brand-projects";
import type { LandmarkPost } from "@/lib/minbar/quds-landmarks";
import { LANDMARKS, type MapSpot } from "./landmarks";

/**
 * The map's hotspots for a locale: the fixed geometry joined to the published
 * `quds-landmarks` posts. A post supplies the title, the excerpt, the landmark
 * page link and (through its first live related campaign) the project button.
 */
export async function buildMapSpots(locale: string, posts: LandmarkPost[], projects: BrandProject[]): Promise<MapSpot[]> {
  const t = await getTranslations({ locale, namespace: "BrandQuds" });
  const byId = new Map(projects.map((p) => [p.id, p]));
  return LANDMARKS.map((l) => {
    const post = posts.find((p) => p.key === l.id);
    const project = post?.campaignIds.map((id) => byId.get(id)).find(Boolean);
    return {
      ...l,
      title: post?.title || t(`lm.${l.id}`),
      text: post?.excerpt ?? "",
      href: post ? miaPath("qudsLandmark", locale, l.id) : null,
      project: project ? { href: miaPath("projectDetail", locale, project.slug), title: project.title } : null,
    };
  });
}
