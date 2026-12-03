import "server-only";
import { prisma } from "@/lib/prisma";
import { pickTranslation, translationLocaleWhere } from "@/lib/i18n/translation-fallback";
import { getArticle, type MinbarArticleDetail } from "./posts";

/**
 * The Al-Aqsa landmarks of the Quds pages (`/quds`, `/quds/[id]`), read from
 * the blog CMS: every landmark is a published post in the post category slugged
 * `quds-landmarks`, and the post's base slug is the landmark id
 * (`dome-of-the-rock`, `qibli-mosque`, …). The dashboard's posts editor owns
 * the title, excerpt, body, cover and the related campaigns (`campaignIds`).
 *
 * A landmark with no published post has no page; the map still labels it.
 */
export const QUDS_LANDMARKS_CATEGORY = "quds-landmarks";

export interface LandmarkPost {
  id: string;
  /** The post's base slug, which is the landmark id. */
  key: string;
  title: string;
  excerpt: string;
  cover: string | null;
  campaignIds: string[];
}

const inCategory = { category: { is: { slug: QUDS_LANDMARKS_CATEGORY } } } as const;

/** Every published landmark post, in the visitor's locale. Empty when the database is unreachable. */
export async function listLandmarkPosts(locale: string): Promise<LandmarkPost[]> {
  try {
    const rows = await prisma.post.findMany({
      where: { published: true, slug: { not: null }, ...inCategory },
      orderBy: { createdAt: "asc" },
      select: {
        id: true,
        slug: true,
        title: true,
        description: true,
        image: true,
        campaignIds: true,
        translations: {
          where: translationLocaleWhere(locale),
          take: 2,
          select: { locale: true, title: true, description: true, image: true },
        },
      },
    });
    return rows.map((row) => {
      const t = pickTranslation(row.translations, locale);
      return {
        id: row.id,
        key: row.slug ?? row.id,
        title: t?.title || row.title || "",
        excerpt: t?.description || row.description || "",
        cover: t?.image || row.image || null,
        campaignIds: row.campaignIds ?? [],
      };
    });
  } catch (err) {
    console.error("listLandmarkPosts failed:", err);
    return [];
  }
}

/** One landmark's published post (full body included), or `null` when none is published under that id. */
export async function getLandmarkPost(key: string, locale: string): Promise<MinbarArticleDetail | null> {
  try {
    const row = await prisma.post.findFirst({
      where: { published: true, slug: key, ...inCategory },
      select: { id: true },
    });
    return row ? await getArticle(row.id, locale) : null;
  } catch (err) {
    console.error("getLandmarkPost failed:", err);
    return null;
  }
}
