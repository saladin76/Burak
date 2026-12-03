import { SITE_FONTS } from "../site-config";
import { EMAIL_SYMBOL_FONT, markEmailSymbols } from "./email-symbols";

/**
 * Email font stacks, from the identity in `lib/site-config.ts`: the brand body
 * face (it carries Arabic, Latin and Turkish glyphs) in every locale, the brand
 * Kufi face for headings, and readable client fallbacks.
 * This is what email recipients should see by default.
 */
export const APP_FONT_STACK =
  `"${SITE_FONTS.family.body}", -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, Geneva, Verdana, sans-serif`;

/** Body stack of every automatic email (the name is historical: it serves all locales). */
export const ARABIC_EMAIL_FONT_STACK: string = SITE_FONTS.stack.email;

/** Heading stack for emails: the brand Kufi face, then the body stack. */
export const EMAIL_HEADING_FONT_STACK = `"${SITE_FONTS.family.heading}", ${SITE_FONTS.stack.email}`;

const HEADING_TAG = /^<h[1-6]\b/i;

/**
 * What @usewaypoint/email-builder renders for the default `MODERN_SANS` enum.
 * We string-swap this for APP_FONT_STACK so blocks using the editor's default
 * font carry the same look as the rest of the app. Admin-chosen fonts (BOOK_SANS,
 * MODERN_SERIF, etc.) are untouched.
 */
export const MODERN_SANS_STACK =
  '"Helvetica Neue", "Arial Nova", "Nimbus Sans", Arial, sans-serif';

/** Stylesheet URL used by emails AND the editor preview. */
export const APP_FONT_GOOGLE_LINK: string = SITE_FONTS.googleCss;

export function applyAppFont(html: string, locale?: string): string {
  const arabic = locale?.toLowerCase().split(/[-_]/)[0] === "ar";
  let out = html.replace(/<[a-z][^>]*>/gi, tag => {
    const symbolic = /data-email-symbol=["']true["']/i.test(tag);
    const heading = HEADING_TAG.test(tag);
    return tag.replace(/\bstyle\s*=\s*(["'])(.*?)\1/gi, (_attribute, quote: string, css: string) => {
      const decoded = css.replace(/&quot;/g, '"').replace(/&#(?:39|x27);/gi, "'").replace(/&amp;/g, "&");
      let next = arabic && !symbolic
        ? decoded.replace(/font-family\s*:\s*[^;]*/gi, `font-family:${heading ? EMAIL_HEADING_FONT_STACK : ARABIC_EMAIL_FONT_STACK}`)
        : decoded.split(MODERN_SANS_STACK).join(heading ? EMAIL_HEADING_FONT_STACK : APP_FONT_STACK);
      // A heading that only inherits the layout font gets the brand Kufi face.
      if (heading && !symbolic && !/font-family\s*:/i.test(next)) {
        const base = next.replace(/;\s*$/, "");
        next = `${base}${base.trim() ? ";" : ""}font-family:${EMAIL_HEADING_FONT_STACK}`;
      }
      const escaped = next.replace(/&/g, "&amp;").replace(quote === '"' ? /"/g : /'/g, quote === '"' ? "&quot;" : "&#39;");
      return `style=${quote}${escaped}${quote}`;
    });
  });
  const linkTag = `<link rel="stylesheet" href="${APP_FONT_GOOGLE_LINK}" />`;
  if (out.includes(APP_FONT_GOOGLE_LINK)) return out;
  if (out.includes("<head>")) {
    out = out.replace("<head>", `<head>${linkTag}`);
  } else if (/<head[^>]*>/.test(out)) {
    out = out.replace(/<head([^>]*)>/, `<head$1>${linkTag}`);
  } else out = out.replace(/<html[^>]*>/i, `$&<head>${linkTag}</head>`);
  return out;
}

/** Transactional mail has a restrained scale in every language. Explicit
 * inline styles also work in email clients which discard head stylesheets. */
export function automaticEmailHtml(html: string, locale?: string): string {
  const font = ARABIC_EMAIL_FONT_STACK;
  const styled = markEmailSymbols(html).replace(/<(body|main|table|td|div|p|span|a|strong|b|li|h[1-6])\b([^>]*)>/gi, (_tag, tag: string, attrs: string) => {
    const heading = /^h[1-6]$/i.test(tag);
    const symbolic = /data-email-symbol=["']true["']/i.test(attrs);
    const baseSize = heading ? (/^h1$/i.test(tag) ? 22 : 18) : 14;
    const styleMatch = /\bstyle\s*=\s*(["'])(.*?)\1/i.exec(attrs);
    let css = (styleMatch?.[2] ?? "").replace(/&quot;/g, '"').replace(/&#(?:39|x27);/gi, "'").replace(/&amp;/g, "&");
    const requested = /(?:^|;)\s*font-size\s*:\s*([\d.]+)px\b/i.exec(css);
    const size = requested ? Math.min(Number(requested[1]), symbolic ? 64 : baseSize) : baseSize;
    const symbolLineHeight = symbolic ? /(?:^|;)\s*line-height\s*:\s*([^;]+)/i.exec(css)?.[1] : null;
    css = css.replace(/(?:^|;)\s*(?:font-family|font-size|line-height|-webkit-text-size-adjust)\s*:[^;]*/gi, "");
    css = css.replace(/;{2,}/g, ";").replace(/^;|;$/g, "");
    css += `${css ? ";" : ""}font-family:${symbolic ? EMAIL_SYMBOL_FONT : heading ? EMAIL_HEADING_FONT_STACK : font};font-size:${size}px;line-height:${symbolLineHeight || (heading ? "1.5" : "1.8")};-webkit-text-size-adjust:100%`;
    const rest = attrs.replace(/\bstyle\s*=\s*(["'])(.*?)\1/i, "").trim();
    return `<${tag}${rest ? ` ${rest}` : ""} style="${css.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">`;
  });
  const light = '<meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light">';
  const htmlWithScheme = /<meta[^>]+name=["']color-scheme["']/i.test(styled)
    ? styled
    : /<head\b[^>]*>/i.test(styled) ? styled.replace(/<head\b[^>]*>/i, `$&${light}`) : styled.replace(/<html\b[^>]*>/i, `$&<head>${light}</head>`);
  return applyAppFont(htmlWithScheme, locale);
}
