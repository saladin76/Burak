import { SITE_CONFIG, localized } from "@/lib/site-config";
/**
 * The few pieces of homepage media that are configuration rather than content.
 *
 * Everything that used to be listed here  the courses, the video programmes,
 * the achievement and endorsement reels  is CMS content now: Course,
 * VideoPlaylist and Video rows, managed from the dashboard and read through
 * `lib/minbar/cms.ts`. What remains is the homepage intro film, which is set
 * per locale in the site config (`SITE_CONFIG.introVideo`).
 */

/**
 * The intro video differs by language edition  the Arabic, Turkish and
 * international cuts are separate recordings, not subtitles of one.
 */
export function introVideoId(locale: string): string {
  return localized(SITE_CONFIG.introVideo, locale);
}

