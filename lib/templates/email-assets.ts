import { SITE_CONFIG } from "../site-config";
export const INSTITUTION_EMAIL_LOGO_PATH = SITE_CONFIG.logo.emailAr;
/** The PNG email wordmark for a locale: Arabic for `ar`, the Latin wordmark for every other locale. */
export const emailLogoPathFor = (locale?: string | null): string =>
  locale?.toLowerCase().split(/[-_]/)[0] === "ar" ? SITE_CONFIG.logo.emailAr : SITE_CONFIG.logo.emailLatin;

/** Email clients cannot resolve relative paths; many strip base64 image URLs.
 * Repair the identifiable institutional logo without replacing donor/project photos. */
export function normalizeEmailAssets(html: string, siteUrl = SITE_CONFIG.url): string {
  let origin = SITE_CONFIG.url;
  try { const site = new URL(siteUrl); if (site.protocol === "https:") origin = site.origin; } catch {}
  return html.replace(/<(?:img|a)\b[^>]*>/gi, tag => {
    const isImage = /^<img\b/i.test(tag);
    const institutionalClass = /\bclass\s*=\s*(["'])(?:[^"']*\s)?logo(?:\s[^"']*)?\1/i.test(tag) && html.includes("mia-auto-mail");
    const alt = /\balt\s*=\s*(["'])(.*?)\1/i.exec(tag)?.[2] ?? "";
    return tag.replace(/\b(src|href)\s*=\s*(["'])(.*?)\2/gi, (attribute, key: string, quote: string, value: string) => {
      let next = value;
      if (isImage && key.toLowerCase() === "src" && /^data:image\//i.test(value) && ((alt.includes(SITE_CONFIG.name.ar) || alt.toLowerCase().includes(SITE_CONFIG.shortName.toLowerCase())) || institutionalClass)) {
        next = new URL(INSTITUTION_EMAIL_LOGO_PATH, origin).href;
      } else if (/^\/(?!\/)/.test(value)) next = new URL(value, origin).href;
      return next === value ? attribute : `${key}=${quote}${next}${quote}`;
    });
  });
}
