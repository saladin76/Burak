/**
 * SITE CONFIG — the single source of the foundation's identity.
 *
 * Name, logos, colours, contacts, social accounts and SEO copy all live here.
 * Pages, emails, receipts, certificates, the Tailwind theme and the JSON-LD
 * schema read from this file; nothing else may hardcode them. To rebrand,
 * change this file only.
 *
 * Values come from the approved design (`../Burak-design`: `lib/data.ts`
 * → `contact`/`socials`, `lib/dict/*.ts` → `meta`, `app/globals.css` → `@theme`).
 *
 * This module must stay dependency-free (no `@/` imports): `tailwind.config.ts`
 * imports it at build time.
 */

/** Locales the brand copy is written for (BASE_PLAN D3). */
export type BrandLocale = "ar" | "en" | "fr" | "tr" | "id" | "pt" | "es" | "de";
type Localized<T = string> = Record<BrandLocale, T>;

const isBrandLocale = (locale: string): locale is BrandLocale =>
  ["ar", "en", "fr", "tr", "id", "pt", "es", "de"].includes(locale);

/** Pick the value for `locale`, falling back to English. */
export function localized<T>(map: Localized<T>, locale?: string | null): T {
  return locale && isBrandLocale(locale) ? map[locale] : map.en;
}

/* ── Colours ────────────────────────────────────────────────────────────────
 * From the design's `@theme`: the logo's petrol/turquoise, the Dome of the
 * Rock brass, and a pale Jerusalem-stone ground. Ramps are 50 → 950. */
const SHADES = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"] as const;
export type Shade = (typeof SHADES)[number];
export type Ramp = Record<Shade, string>;

const TEAL: Ramp = {
  50: "#EEF8FB", 100: "#DFF1F7", 200: "#C5E5F1", 300: "#8ACBDA", 400: "#3AAFC9",
  500: "#007DA5", 600: "#006A8C", 700: "#005F80", 800: "#004A66", 900: "#003D55", 950: "#002A3B",
};
const BRASS: Ramp = {
  50: "#FCF8EE", 100: "#F8EDD2", 200: "#F0DBA6", 300: "#EBCD7A", 400: "#DDB252",
  500: "#C99A2E", 600: "#AC7F22", 700: "#8A641D", 800: "#6F501C", 900: "#5C421A", 950: "#33230B",
};
/** Neutrals carry the petrol tint so greys sit under the brand (design `stone-*`, `ink`, `muted`). */
const STONE: Ramp = {
  50: "#F5F9FB", 100: "#EAF3F7", 200: "#D6E6ED", 300: "#B5D2DE", 400: "#8AA9B6",
  500: "#5F8494", 600: "#48626D", 700: "#345059", 800: "#213C47", 900: "#0D2A36", 950: "#071C25",
};

export const SITE_COLORS = {
  /** Darkest logo petrol: dark surfaces, headings. */
  deep: TEAL[950],
  /** Logo dark colour (`--color-night`). */
  navy: TEAL[900],
  /** Slightly lighter dark surface (`--color-night-2`). */
  soft: TEAL[800],
  /** Primary logo colour: donate buttons and main actions. */
  action: TEAL[500],
  /** Pressed/hover state of {@link action}. */
  actionDark: TEAL[600],
  /**
   * UI accent: hairlines, eyebrows, highlights. The design's rule is "2025
   * identity colours only, no gold in the interface" (`--color-accent-400`).
   */
  accent: TEAL[400],
  accentDark: TEAL[500],
  /** Dome of the Rock gold: only for real gold objects (the Dome, lamp light, seals). */
  brass: BRASS[500],
  /** Lamp-flame glow. */
  flame: BRASS[300],
  /** Campaign yellow: urgent labels only. */
  sun: "#F6D03F",
  /** Dome of the Rock tiles. */
  tile: "#3AAFC9",
  cobalt: "#1D4F91",
  /** "Waves of giving", from the 2025 identity guide (outer Dome colours). */
  waves: ["#399BB6", "#52A6C0", "#3AAFC9", "#64B6D0", "#8ACBDA", "#AEDDEC", "#C5E5F1"],
  /** Success / confirmed (design `olive`). */
  success: "#56693A",
  /** Errors and destructive actions. Not a brand colour; kept a clear red. */
  danger: "#B42318",
  dangerDark: "#912018",
  /** Page ground and quiet section ground. */
  ground: STONE[50],
  groundAlt: STONE[100],
  white: "#FFFFFF",
  ink: STONE[900],
  muted: STONE[600],
  ramps: { teal: TEAL, brass: BRASS, stone: STONE },
} as const;

export const SITE_SHADES = SHADES;

/* ── Fonts ─────────────────────────────────────────────────────────────────
 * From the design (README + `globals.css`):
 *   - heading (`font-kufi`): Reem Kufi for headings and figures. It is the free
 *     stand-in for the licensed AwanZaman, which wins when its files are present.
 *   - body (`font-sans`): IBM Plex Sans Arabic for body text in every locale. It
 *     carries Latin and Turkish glyphs, so Latin pages use it too.
 *   - verse (`font-naskh`): Amiri for Qur'anic verses and hadith.
 * The files are self-hosted under `public/fonts/` (`scripts/vendor-google-fonts.mjs`).
 * Emails cannot use them, so they load the same families from Google Fonts. */
const FONT_FAMILY = {
  heading: "Reem Kufi",
  body: "IBM Plex Sans Arabic",
  verse: "Amiri",
} as const;

export const SITE_FONTS = {
  family: FONT_FAMILY,
  /** CSS font stacks: use these wherever a font-family is written by hand. */
  stack: {
    heading: `"AwanZaman", "${FONT_FAMILY.heading}", "${FONT_FAMILY.body}", system-ui, sans-serif`,
    body: `"${FONT_FAMILY.body}", system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif`,
    verse: `"${FONT_FAMILY.verse}", "${FONT_FAMILY.body}", serif`,
    /** Email clients: no system-ui, safe fallbacks only. */
    email: `"${FONT_FAMILY.body}", Tahoma, Arial, sans-serif`,
  },
  /** Google Fonts stylesheet for emails and standalone HTML outside the Next app. */
  googleCss:
    "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Reem+Kufi:wght@400..700&family=Amiri:wght@400;700&display=swap",
} as const;

/* ── Identity ──────────────────────────────────────────────────────────── */
const NAME: Localized = {
  ar: "مؤسسة البراق",
  en: "Burak Foundation",
  tr: "Burak Derneği",
  fr: "Fondation Burak",
  de: "Burak-Stiftung",
  id: "Yayasan Burak",
  es: "Fundación Burak",
  pt: "Fundação Burak",
};

const TAGLINE: Localized = {
  ar: "البراق طريقك إلى القدس",
  en: "Your Path to Al-Quds",
  tr: "Kudüs'e Giden Yolunuz",
  fr: "Votre chemin vers Al-Qods",
  de: "Ihr Weg nach Al-Quds",
  id: "Jalan Anda Menuju Al-Quds",
  es: "Tu camino hacia Al-Quds",
  pt: "O seu caminho para Al-Quds",
};

const DESCRIPTION: Localized = {
  ar: "مؤسسة البراق: مؤسسة إنسانية منذ 2011 للتعريف بالمسجد الأقصى المبارك وإعمار القدس ودعم صمود المقدسيين وإغاثة أهلنا في غزة.",
  en: "Burak Foundation: a humanitarian organisation since 2011 introducing Al-Aqsa Mosque, reviving Jerusalem, supporting the steadfastness of Jerusalemites and relieving our people in Gaza.",
  tr: "Burak Derneği: 2011'den bu yana Mescid-i Aksa'yı tanıtan, Kudüs'ü imar eden, Kudüslülerin direnişini destekleyen ve Gazze'ye yardım ulaştıran insani yardım kuruluşu.",
  fr: "Fondation Burak : organisation humanitaire depuis 2011 qui fait connaître la mosquée Al-Aqsa, fait revivre Jérusalem, soutient la résilience des Jérusalémites et vient en aide à nos frères de Gaza.",
  de: "Burak-Stiftung: eine humanitäre Organisation seit 2011, die die Al-Aqsa-Moschee bekannt macht, Jerusalem belebt, die Standhaftigkeit der Jerusalemer stärkt und den Menschen in Gaza hilft.",
  id: "Yayasan Burak: lembaga kemanusiaan sejak 2011 yang memperkenalkan Masjid Al-Aqsa, memakmurkan Al-Quds, mendukung keteguhan warga Al-Quds, dan membantu saudara kita di Gaza.",
  es: "Fundación Burak: organización humanitaria desde 2011 que da a conocer la mezquita de Al-Aqsa, revitaliza Jerusalén, apoya la firmeza de sus habitantes y socorre a nuestra gente en Gaza.",
  pt: "Fundação Burak: organização humanitária desde 2011 que dá a conhecer a Mesquita de Al-Aqsa, revitaliza Jerusalém, apoia a firmeza dos seus habitantes e socorre o nosso povo em Gaza.",
};

/* ── Contacts ─────────────────────────────────────────────────────────── */
const digits = (phone: string) => phone.replace(/[^\d]/g, "");

export const SITE_CONTACT = {
  /** Registered Turkish association name. */
  legalName: "Burak Mukaddes Mekanları Tanıtma ve Kültür Derneği",
  /** Association licence/registry number. QUESTION: not published in the design; empty hides it. */
  licenseNumber: "",
  /** Tax number printed on receipts. QUESTION: not published in the design; empty hides it. */
  taxNumber: "",
  address: "Murat Reis Mah. Payanda Sk. No:23, Bağlarbaşı, Üsküdar / İstanbul",
  email: "info@burakdernegi.org",
  /** Office landline. */
  landline: "+90 216 532 42 90",
  /** Main line (Arabic and English). */
  phone: "+90 531 280 02 17",
  /** Turkish-language line. */
  phoneTr: "+90 507 460 18 41",
  /** WhatsApp number shown to donors (same as the main line). */
  whatsappDisplay: "+90 531 280 02 17",
  /** Digits only, for wa.me links and the WhatsApp Business API. */
  whatsapp: "905312800217",
} as const;

/** `tel:` href for any display phone number. */
export const telHref = (phone: string) => `tel:+${digits(phone)}`;
/** The phone line to show for a locale (Turkish visitors get the Turkish line). */
export const phoneFor = (locale?: string | null) => (locale === "tr" ? SITE_CONTACT.phoneTr : SITE_CONTACT.phone);
export const WHATSAPP_URL = `https://wa.me/${SITE_CONTACT.whatsapp}`;

/* ── Social ───────────────────────────────────────────────────────────── */
/** Account handle per language market (design `contact.handles`). */
export const SOCIAL_HANDLE: Localized = {
  ar: "alburakorg",
  tr: "burakdernegi",
  de: "burakdernegi",
  en: "alburakorgen",
  fr: "alburakorgen",
  id: "alburakorgen",
  es: "alburakorgen",
  pt: "alburakorgen",
};

export type SocialNetwork = "facebook" | "instagram" | "x" | "tiktok" | "youtube";
export interface SocialLink {
  network: SocialNetwork;
  label: string;
  href: string;
}

/** The social accounts to show for a locale. YouTube and TikTok have no English channel, so they use the Arabic one. */
export function socialLinksFor(locale?: string | null): SocialLink[] {
  const h = localized(SOCIAL_HANDLE, locale);
  const video = h === "alburakorgen" ? "alburakorg" : h;
  return [
    { network: "facebook", label: "Facebook", href: `https://www.facebook.com/${h}` },
    { network: "instagram", label: "Instagram", href: `https://www.instagram.com/${h}` },
    { network: "x", label: "X", href: `https://x.com/${h}` },
    { network: "tiktok", label: "TikTok", href: `https://www.tiktok.com/@${video}` },
    { network: "youtube", label: "YouTube", href: `https://www.youtube.com/@${video}` },
  ];
}

/* ── SEO ──────────────────────────────────────────────────────────────── */
export interface LocaleSeo {
  siteName: string;
  title: string;
  description: string;
  keywords: string[];
  titleTemplate: string;
  campaigns: { title: string; description: string };
  about: { title: string; description: string };
  contact: { title: string; description: string };
  blog: { title: string; description: string };
}

const PAGE_TITLES: Localized<{ campaigns: string; about: string; contact: string; blog: string }> = {
  ar: { campaigns: "مشاريعنا", about: "من نحن", contact: "تواصل معنا", blog: "الأخبار والمقالات" },
  en: { campaigns: "Our Projects", about: "About Us", contact: "Contact Us", blog: "News & Articles" },
  tr: { campaigns: "Projelerimiz", about: "Hakkımızda", contact: "İletişim", blog: "Haberler ve Makaleler" },
  fr: { campaigns: "Nos projets", about: "Qui sommes-nous", contact: "Contact", blog: "Actualités et articles" },
  de: { campaigns: "Unsere Projekte", about: "Über uns", contact: "Kontakt", blog: "Nachrichten & Artikel" },
  id: { campaigns: "Proyek Kami", about: "Tentang Kami", contact: "Hubungi Kami", blog: "Berita & Artikel" },
  es: { campaigns: "Nuestros proyectos", about: "Quiénes somos", contact: "Contacto", blog: "Noticias y artículos" },
  pt: { campaigns: "Os nossos projetos", about: "Quem somos", contact: "Contacto", blog: "Notícias e artigos" },
};

const KEYWORDS: Localized<string[]> = {
  ar: ["مؤسسة البراق", "المسجد الأقصى", "القدس", "غزة", "تبرع", "زكاة", "صدقة جارية", "كفالة", "إعمار القدس"],
  en: ["Burak Foundation", "Al-Aqsa Mosque", "Jerusalem", "Al-Quds", "Gaza", "donate", "zakat", "sadaqah", "charity"],
  tr: ["Burak Derneği", "Mescid-i Aksa", "Kudüs", "Gazze", "bağış", "zekât", "sadaka", "yardım"],
  fr: ["Fondation Burak", "mosquée Al-Aqsa", "Jérusalem", "Al-Qods", "Gaza", "don", "zakat", "sadaqa"],
  de: ["Burak-Stiftung", "Al-Aqsa-Moschee", "Jerusalem", "Al-Quds", "Gaza", "spenden", "Zakat", "Sadaqa"],
  id: ["Yayasan Burak", "Masjid Al-Aqsa", "Al-Quds", "Yerusalem", "Gaza", "donasi", "zakat", "sedekah"],
  es: ["Fundación Burak", "mezquita de Al-Aqsa", "Jerusalén", "Al-Quds", "Gaza", "donar", "zakat", "sadaqa"],
  pt: ["Fundação Burak", "Mesquita de Al-Aqsa", "Jerusalém", "Al-Quds", "Gaza", "doar", "zakat", "sadaqa"],
};

const OG_LOCALE: Localized = {
  ar: "ar_AR", en: "en_US", tr: "tr_TR", fr: "fr_FR", de: "de_DE", id: "id_ID", es: "es_ES", pt: "pt_PT",
};

function buildSeo(locale: BrandLocale): LocaleSeo {
  const siteName = NAME[locale];
  const description = DESCRIPTION[locale];
  const page = (title: string) => ({ title: `${title} | ${siteName}`, description });
  const titles = PAGE_TITLES[locale];
  return {
    siteName,
    title: `${siteName} — ${TAGLINE[locale]}`,
    description,
    keywords: KEYWORDS[locale],
    titleTemplate: `%s | ${siteName}`,
    campaigns: page(titles.campaigns),
    about: page(titles.about),
    contact: page(titles.contact),
    blog: page(titles.blog),
  };
}

/* ── The config ───────────────────────────────────────────────────────── */
export const SITE_CONFIG = {
  /** Production origin, no trailing slash. `NEXT_PUBLIC_SITE_URL` overrides it per deployment. */
  url: "https://burakdernegi.org" as string,
  domain: "burakdernegi.org" as string,
  shortName: "Burak" as string,
  foundedYear: 2011,
  name: NAME,
  tagline: TAGLINE,
  description: DESCRIPTION,
  logo: {
    /** Arabic wordmark, on light and dark grounds. */
    ar: "/brand/burak-logo.svg",
    arWhite: "/brand/burak-logo-white.svg",
    /** Latin (Turkish) wordmark, used for every non-Arabic locale. */
    latin: "/brand/burak-logo-tr.svg",
    latinWhite: "/brand/burak-logo-tr-white.svg",
    /** PNG wordmarks for emails (most email clients do not render SVG). Regenerate with `node scripts/build-brand-icons.mjs`. */
    emailAr: "/brand/burak-logo.png",
    emailLatin: "/brand/burak-logo-tr.png",
    /** Square mark used for favicons and the JSON-LD logo. */
    mark: "/brand/burak-logo.svg",
    /** 512px PNG app icon (browser notifications, PWA). */
    icon: "/brand/burak-site-icon.png",
    /** Default social share image (1200×630). */
    ogImage: "/brand/og.png",
    /** Hero photograph of Al-Aqsa. */
    hero: "/brand/hero-aqsa.jpg",
    heroSmall: "/brand/hero-aqsa-sm.jpg",
  },
  /**
   * YouTube id of the intro film per locale (design `lib/data.ts` → `introVideo`,
   * the foundation's Turkish introduction). An empty value shows the Al-Aqsa
   * photograph with no play button.
   */
  introVideo: { ar: "WlGnVeDyhig", en: "WlGnVeDyhig", tr: "WlGnVeDyhig", fr: "WlGnVeDyhig", de: "WlGnVeDyhig", id: "WlGnVeDyhig", es: "WlGnVeDyhig", pt: "WlGnVeDyhig" } as Localized,
  colors: SITE_COLORS,
  fonts: SITE_FONTS,
  contact: SITE_CONTACT,
  ogLocale: OG_LOCALE,
  /** Email sender display name per locale. */
  emailSenderName: NAME,
} as const;

/** The hostnames the public site answers on (apex and www). */
export const SITE_HOSTS: readonly string[] = [SITE_CONFIG.domain, `www.${SITE_CONFIG.domain}`];
/** True for the site's own hostname or any subdomain of it. */
export const isOwnHost = (host: string) => {
  const h = host.toLowerCase().replace(/\.$/, "");
  return h === SITE_CONFIG.domain || h.endsWith(`.${SITE_CONFIG.domain}`);
};
/** The domain escaped for use inside a RegExp source (`burakdernegi\.org`). */
export const SITE_DOMAIN_PATTERN = SITE_CONFIG.domain.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The foundation's name in a locale. */
export const siteName = (locale?: string | null) => localized(NAME, locale);
/** Logo for a locale and ground. Arabic gets the Arabic wordmark; every other locale the Latin one. */
export const logoFor = (locale?: string | null, onDark = false) =>
  locale === "ar"
    ? onDark ? SITE_CONFIG.logo.arWhite : SITE_CONFIG.logo.ar
    : onDark ? SITE_CONFIG.logo.latinWhite : SITE_CONFIG.logo.latin;
/** Absolute PNG logo URL for emails. */
export const emailLogoFor = (locale?: string | null) =>
  `${SITE_CONFIG.url}${locale === "ar" ? SITE_CONFIG.logo.emailAr : SITE_CONFIG.logo.emailLatin}`;
/** SEO copy for a locale (English for any locale without brand copy). */
export const seoFor = (locale?: string | null): LocaleSeo => buildSeo(isBrandLocale(locale ?? "") ? (locale as BrandLocale) : "en");
/** Open Graph locale code (`ar_AR`). */
export const ogLocaleFor = (locale?: string | null) => localized(OG_LOCALE, locale);
