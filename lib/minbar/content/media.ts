/**
 * Field imagery: the foundation's own photographs, as published on
 * burakdernegi.org (source: the approved design, `../Burak-design/lib/data.ts`).
 *
 * This is design-time media that the dashboard's media library replaces later;
 * until then it stays the single source so a photo swap is one edit rather
 * than a sweep across pages. Projects normally carry their own image from the
 * CMS; `imageForSlug` only covers a project with none.
 *
 * Galleries never borrow a photo from a different region: a Gaza photograph on
 * an Al-Quds project misrepresents the work.
 */
import { SITE_CONFIG } from "@/lib/site-config";

const UPLOADS = `${SITE_CONFIG.url}/uploads/`;
const upload = (file: string) => UPLOADS + file;

export const GAZA_FOOD = [
  "UKWn6JFNW9PLW8MDh92Q_1750769530404.jpg",
  "usMREf0B9uL1oU9RkPkw_1772443108955.jpg",
  "Mwq7PwPCkNkVaTgmQ5Xj_1771500103829.jpg",
  "wghXSvtE3KPRIaUpT1z8_1750771589496.jpg",
].map(upload);
export const GAZA_WATER = [
  "rleR52wiacNQ3t1Gfab8_1772151888768.jpg",
  "7FYw2KnPAmNK8f29HGF8_1778937683106.jpg",
].map(upload);
export const GAZA_RELIEF = [
  "YX1kWe2CEEKDjTnMvmDP_1762343661189.png",
  "68QLyifrJLARnsz3sWwt_1750925391074.jpg",
  "ZdOHeuKdIXbfXNyfW8PL_1750769992836.jpg",
  "53gayMENcT13S27ifJZs_1785860891046.jpg",
  "dXiW4xx7fdx34S4wqeIk_1750770707580.jpg",
].map(upload);
export const QUDS = [
  "npuqaXxfG09x9QZ61UKK_1751026555644.jpg",
  "4RB4RefbQ4M3ISO8LJkn_1751026297780.jpg",
  "JWaCyRlwJgqaskB6Zlvh_1771494661308.jpg",
  "J4aNrqssOtxVlcxX8pHL_1751026461749.jpg",
  "QjFvzgrxsEvbqLSeLuXs_1771495221952.jpg",
  "Mx3UoJMQX52fbPrnX0ub_1782332719542.jpg",
  "ZkTqRd0lj32uXlvlCYdi_1742931186211.jpg",
].map(upload);

/** Named stills the homepage and section headers reuse. */
export const IMG = {
  meals: GAZA_FOOD[0],
  parcels: GAZA_RELIEF[0],
  bread: GAZA_FOOD[3],
  water: GAZA_WATER[0],
  quds: QUDS[0],
  aqsa: SITE_CONFIG.logo.hero,
} as const;

export type ImageKey = keyof typeof IMG;

/** Fallback photograph per project slug, for a project the CMS left without one. */
const BY_SLUG: Record<string, string> = {};

/** Photograph for a project, or `null` when none is genuinely associated. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function imageForSlug(slug: string | null | undefined, width = 1000): string | null {
  if (!slug) return null;
  return BY_SLUG[slug] ?? null;
}

/** Regional galleries used by the "from the field" strips. */
const BANKS: Record<string, string[]> = {
  gaza: [...GAZA_FOOD, ...GAZA_RELIEF, ...GAZA_WATER],
  "al-quds": [...QUDS],
  "al-aqsa": [...QUDS],
};

/** A gallery for a region; regions without their own photographs get none. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function galleryFor(region: string, count = 6, width = 700): string[] {
  const bank = BANKS[region];
  if (!bank) return [];
  return Array.from({ length: Math.min(count, bank.length) }, (_, i) => bank[i]);
}

/** YouTube poster frame for a video id. */
export const youtubeThumb = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

/** Watch URL for a video, with an optional start offset in seconds. */
export const youtubeWatch = (id: string, start?: number) =>
  `https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ""}`;

/** Embed URL. `autoplay` is only ever used for a click-initiated modal. */
export const youtubeEmbed = (id: string, opts: { autoplay?: boolean; start?: number } = {}) => {
  const params = new URLSearchParams();
  if (opts.autoplay) params.set("autoplay", "1");
  if (opts.start) params.set("start", String(opts.start));
  const qs = params.toString();
  return `https://www.youtube.com/embed/${id}${qs ? `?${qs}` : ""}`;
};
