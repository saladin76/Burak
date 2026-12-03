import { SITE_COLORS, SITE_CONFIG, SITE_CONTACT, localized, phoneFor, siteName, socialLinksFor, telHref } from "../site-config";
import { emailLogoPathFor } from "./email-assets";
import { APP_FONT_GOOGLE_LINK, ARABIC_EMAIL_FONT_STACK, EMAIL_HEADING_FONT_STACK } from "./font";

/**
 * The Burak email frame shared by every hand-built transactional email.
 *
 * Look (design `../Burak-design`: `Footer.tsx`, `Receipt.tsx`): pale stone
 * ground, a white card opened by a petrol band and a thin turquoise rule, the
 * PNG wordmark, ink copy with muted secondary text, turquoise action buttons,
 * and a petrol footer band with the foundation's name, contacts and social
 * accounts. Colours, fonts, name and contacts all come from `site-config`.
 *
 * Email-safe: table layout, inline styles, `bgcolor` fallbacks, no SVG.
 */

const { teal, stone } = SITE_COLORS.ramps;

export const EMAIL_COLORS = {
  ground: SITE_COLORS.ground,
  groundAlt: SITE_COLORS.groundAlt,
  card: SITE_COLORS.white,
  ink: SITE_COLORS.ink,
  muted: SITE_COLORS.muted,
  heading: SITE_COLORS.navy,
  band: SITE_COLORS.navy,
  bandDeep: SITE_COLORS.deep,
  bandText: teal[100],
  bandLink: teal[300],
  accent: SITE_COLORS.accent,
  action: SITE_COLORS.action,
  actionDark: SITE_COLORS.actionDark,
  line: stone[200],
  panel: teal[50],
  panelLine: teal[200],
  white: SITE_COLORS.white,
} as const;

/** Font stacks safe inside a double-quoted `style="…"` attribute. */
const inAttribute = (stack: string) => stack.replace(/"/g, "'");
export const EMAIL_FONTS = { body: inAttribute(ARABIC_EMAIL_FONT_STACK), heading: inAttribute(EMAIL_HEADING_FONT_STACK) } as const;

export function escapeEmailHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);
}

const baseLocale = (locale?: string | null) => (locale ?? "").toLowerCase().split(/[-_]/)[0];
export const emailDirection = (locale?: string | null): "rtl" | "ltr" => (baseLocale(locale) === "ar" ? "rtl" : "ltr");

/** A bulletproof turquoise action button. `labelHtml` and `href` are inserted as given: escape them first. */
export function emailButton(labelHtml: string, href: string, options: { fullWidth?: boolean; align?: "center" | "left" | "right" } = {}): string {
  const width = options.fullWidth ? ' width="100%"' : "";
  return `<table role="presentation"${width} cellpadding="0" cellspacing="0" border="0" align="${options.align ?? "center"}" style="margin:0 auto"><tr><td align="center" bgcolor="${EMAIL_COLORS.action}" style="background:${EMAIL_COLORS.action};border-radius:10px;border-bottom:2px solid ${EMAIL_COLORS.actionDark}"><a href="${href}" style="display:${options.fullWidth ? "block" : "inline-block"};padding:13px 26px;color:${EMAIL_COLORS.white};text-decoration:none;font-weight:700;font-size:15px;border-radius:10px">${labelHtml}</a></td></tr></table>`;
}

/** A quiet secondary link in the action colour. */
export function emailLink(labelHtml: string, href: string): string {
  return `<a href="${href}" style="color:${EMAIL_COLORS.action};font-weight:600;text-decoration:underline">${labelHtml}</a>`;
}

/** A pale turquoise panel for facts (amount, reference, code). */
export function emailPanel(innerHtml: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${EMAIL_COLORS.panel}" style="background:${EMAIL_COLORS.panel};border:1px solid ${EMAIL_COLORS.panelLine};border-radius:12px"><tr><td style="padding:14px 18px;color:${EMAIL_COLORS.heading};font-size:14px;line-height:1.8">${innerHtml}</td></tr></table>`;
}

/** The petrol footer band: name, tagline, address, email, phone, social accounts and site link. */
export function emailFooter(locale?: string | null, siteUrl: string = SITE_CONFIG.url): string {
  const c = EMAIL_COLORS;
  const name = escapeEmailHtml(siteName(locale));
  const tagline = escapeEmailHtml(localized(SITE_CONFIG.tagline, locale));
  const phone = phoneFor(locale);
  const link = (href: string, label: string) => `<a href="${escapeEmailHtml(href)}" style="color:${c.bandLink};text-decoration:none">${escapeEmailHtml(label)}</a>`;
  const socials = socialLinksFor(locale).map((s) => link(s.href, s.label)).join(`<span style="color:${c.bandText}"> &nbsp;·&nbsp; </span>`);
  return `<tr><td bgcolor="${c.band}" align="center" style="background:${c.band};padding:26px 28px 24px;border-radius:0 0 18px 18px;color:${c.bandText};font-size:12px;line-height:1.9;text-align:center">
<div style="font-family:${EMAIL_FONTS.heading};font-size:17px;font-weight:700;color:${c.white};margin:0 0 2px">${name}</div>
<div style="font-family:${EMAIL_FONTS.heading};font-size:13px;color:${c.bandLink};margin:0 0 12px">${tagline}</div>
<div style="margin:0">${escapeEmailHtml(SITE_CONTACT.address)}</div>
<div style="margin:0">${link(`mailto:${SITE_CONTACT.email}`, SITE_CONTACT.email)} &nbsp;·&nbsp; <span dir="ltr">${link(telHref(phone), phone)}</span></div>
<div style="margin:10px 0 0">${socials}</div>
<div style="margin:12px 0 0;padding-top:12px;border-top:1px solid ${teal[700]}">${link(siteUrl, SITE_CONFIG.domain)}</div>
</td></tr>`;
}

export interface EmailShellOptions {
  locale?: string | null;
  /** Document `<title>`; escaped here. */
  title: string;
  /** Hidden inbox preview line; escaped here. */
  preheader?: string;
  /** Inner card HTML (already safe). */
  body: string;
  /** Small note on the stone strip above the footer (already safe HTML). */
  note?: string;
  /** Public origin for the logo and site link; defaults to the configured site URL. */
  siteUrl?: string;
  /** Override the logo URL (absolute). */
  logoUrl?: string;
}

/** A complete Burak-branded email document around `body`. */
export function emailShell(options: EmailShellOptions): string {
  const c = EMAIL_COLORS;
  const lang = baseLocale(options.locale) || "en";
  const dir = emailDirection(lang);
  const align = dir === "rtl" ? "right" : "left";
  const site = (options.siteUrl || SITE_CONFIG.url).replace(/\/+$/, "");
  const logo = options.logoUrl || `${site}${emailLogoPathFor(lang)}`;
  const name = escapeEmailHtml(siteName(lang));
  const preheader = options.preheader
    ? `<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;overflow:hidden;opacity:0">${escapeEmailHtml(options.preheader)}</div>`
    : "";
  const note = options.note
    ? `<tr><td bgcolor="${c.groundAlt}" style="background:${c.groundAlt};padding:16px 28px;border-top:1px solid ${c.line};font-size:12px;line-height:1.9;color:${c.muted};text-align:center">${options.note}</td></tr>`
    : "";
  return `<!doctype html>
<html lang="${lang}" dir="${dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light"><title>${escapeEmailHtml(options.title)}</title><link href="${APP_FONT_GOOGLE_LINK}" rel="stylesheet"></head>
<body style="margin:0;padding:0;background:${c.ground};font-family:${EMAIL_FONTS.body};color:${c.ink};-webkit-text-size-adjust:100%">
${preheader}<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${c.ground}" style="background:${c.ground}"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="${c.card}" style="width:100%;max-width:600px;background:${c.card};border:1px solid ${c.line};border-radius:18px">
<tr><td height="10" bgcolor="${c.band}" style="height:10px;background:${c.band};border-radius:18px 18px 0 0;font-size:0px;line-height:0px">&nbsp;</td></tr>
<tr><td height="3" bgcolor="${c.accent}" style="height:3px;background:${c.accent};font-size:0px;line-height:0px">&nbsp;</td></tr>
<tr><td align="center" style="padding:28px 24px 22px;border-bottom:1px solid ${c.line}"><a href="${escapeEmailHtml(site)}" style="text-decoration:none"><img class="logo" src="${escapeEmailHtml(logo)}" width="200" alt="${name}" style="display:block;width:200px;max-width:100%;height:auto;border:0;margin:0 auto"></a></td></tr>
<tr><td dir="${dir}" style="padding:28px 28px 26px;text-align:${align};color:${c.ink};font-size:15px;line-height:1.85">${options.body}</td></tr>
${note}${emailFooter(lang, site)}
</table></td></tr></table></body></html>`;
}

/** A heading in the brand Kufi face. `textHtml` is inserted as given. */
export function emailHeading(textHtml: string, level: 1 | 2 = 1): string {
  return `<h${level} style="margin:0 0 14px;font-family:${EMAIL_FONTS.heading};font-size:${level === 1 ? 22 : 19}px;line-height:1.5;font-weight:700;color:${EMAIL_COLORS.heading}">${textHtml}</h${level}>`;
}

/** A body paragraph. `html` is inserted as given. */
export function emailParagraph(html: string, tone: "ink" | "muted" = "ink"): string {
  return `<p style="margin:0 0 12px;font-size:15px;line-height:1.85;color:${tone === "muted" ? EMAIL_COLORS.muted : EMAIL_COLORS.ink}">${html}</p>`;
}
