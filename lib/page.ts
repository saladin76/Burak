import { notFound } from "next/navigation";
import { getDict, isLang, lhref, locales, type Lang } from "./i18n";

export type LangParams = { params: Promise<{ lang: string }> };

/** يستخرج اللغة من مسار الصفحة ويعيد القاموس ودالة الروابط */
export async function pageLang(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const l = lang as Lang;
  return { lang: l, t: getDict(l), h: (p: string) => lhref(l, p) };
}

/** روابط اللغات والرابط القانوني لكل صفحة (hreflang + canonical + x-default) */
export const alts = (lang: Lang, path: string) => {
  const p = path === "/" ? "" : path;
  return {
    canonical: `/${lang}${p}`,
    languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${p}`])), "x-default": `/ar${p}` },
  };
};

type T = ReturnType<typeof getDict>;
export const metaTitle = async (params: Promise<{ lang: string }>, pick: (t: T) => string, path = "/", desc?: (t: T) => string) => {
  const { lang } = await params;
  const l: Lang = isLang(lang) ? lang : "ar";
  const t = getDict(l);
  const d = desc?.(t);
  return { title: pick(t), alternates: alts(l, path), ...(d ? { description: d, openGraph: { description: d, siteName: t.meta.org, images: ["/brand/og.png"] } } : {}) };
};
