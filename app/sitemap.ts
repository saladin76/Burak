import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { landmarks, news, projects } from "@/lib/data";

const BASE = "https://burakdernegi.org";
const statics = ["", "/about", "/projects", "/zakat", "/monthly", "/lamps", "/teachers-day", "/quds", "/news", "/media", "/reports", "/volunteer", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...statics, ...projects.filter((p) => p.kind !== "zakat").map((p) => `/projects/${p.slug}`), ...news.map((n) => `/news/${n.slug}`), ...landmarks.map((l) => `/quds/${l.id}`)];
  return paths.map((p) => ({
    url: `${BASE}/ar${p}`,
    changeFrequency: p.startsWith("/news") ? "monthly" : "weekly",
    priority: p === "" ? 1 : statics.includes(p) ? 0.8 : 0.6,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${BASE}/${l}${p}`])) },
  }));
}
