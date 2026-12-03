/**
 * The Al-Aqsa landmarks the interactive map knows, with their hotspot position
 * on the map's 620×700 plan (design `lib/data.ts` → `landmarks`, `x`/`y`).
 *
 * Only geometry lives here. Each landmark's content (title, text, cover, the
 * projects that serve it) is a post in the `quds-landmarks` post category whose
 * slug is the landmark id, edited in the dashboard; the map label of a landmark
 * that has no published post yet comes from `BrandQuds.lm.<id>`.
 */
export const LANDMARKS = [
  { id: "dome-of-the-rock", x: 292, y: 292 },
  { id: "dome-of-the-chain", x: 350, y: 296 },
  { id: "qibli-mosque", x: 330, y: 595 },
  { id: "marwani", x: 450, y: 585 },
  { id: "bab-al-rahma", x: 484, y: 330 },
  { id: "buraq-wall", x: 172, y: 560 },
  { id: "bab-al-asbat", x: 440, y: 64 },
  { id: "learning-benches", x: 230, y: 170 },
] as const;

export type LandmarkId = (typeof LANDMARKS)[number]["id"];

export const isLandmarkId = (id: string): id is LandmarkId => LANDMARKS.some((l) => l.id === id);

/** One hotspot as the map renders it: geometry plus the content resolved on the server. */
export interface MapSpot {
  id: LandmarkId;
  x: number;
  y: number;
  title: string;
  /** The post's excerpt; empty when the landmark has no published post. */
  text: string;
  /** The landmark page, or `null` when no published post backs it. */
  href: string | null;
  /** The first project the post links to, when it is live. */
  project: { href: string; title: string } | null;
}
