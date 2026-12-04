/**
 * Seed a fresh Burak Foundation database.
 *
 *   SEED_ADMIN_EMAIL=you@example.org SEED_ADMIN_PASSWORD='a long passphrase' npm run db:seed
 *
 * Idempotent: every record is matched by its slug (or natural key) and updated
 * in place, so it can be run again after editing the fixtures. Translations of
 * seeded records are replaced on every run. Nothing outside the seeded records
 * is touched, and no donation, donor or payment data is created.
 *
 * What it creates:
 *  - the first admin user (from SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD; the
 *    password is only set when the user is created);
 *  - the required settings rows: GlobalSettings and the monthly page settings;
 *  - the design's sample content (prisma/seed/design-data.json, design-faqs.json),
 *    in all 8 locales (ar is the base record, the other 7 are translations):
 *      region and cause categories (the CMS identities the public pages read:
 *      `region-al-quds`, `region-gaza`, `region-palestine`, `type-<cause>`; the
 *      zakat cause is bound to the zakat page template),
 *      28 sample campaigns (the lamps campaign as a shares campaign, one share =
 *      one lamp), urgent flags as dashboard urgent banners shown nowhere,
 *      news posts, the 8 Al-Aqsa landmark posts (category `quds-landmarks`),
 *      FAQs for the zakat, monthly and lamps pages, bank accounts and videos.
 *
 * The 8 languages themselves are configuration, not data (`lib/locales.ts`).
 *
 * Imports are relative and avoid `server-only` modules so the script runs
 * under plain `tsx` outside Next.js.
 */
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import bcrypt from "bcryptjs";
import { PrismaClient, type Prisma } from "@prisma/client";
import { SITE_CONTACT } from "../../lib/site-config";

const prisma = new PrismaClient();
const LOCALES = ["ar", "en", "fr", "tr", "id", "pt", "es", "de"] as const;
const TRANSLATED = LOCALES.filter((l) => l !== "ar");
type Locale = (typeof LOCALES)[number];
type Text = Partial<Record<Locale, string>>;

interface DesignProject {
  slug: string;
  title: Text;
  summary: Text;
  region: "quds" | "gaza" | "palestine";
  kind: string;
  amounts: number[];
  image: string | null;
  monthly: boolean;
  goal: number | null;
  featured: boolean;
  urgent: boolean;
}
interface DesignData {
  regions: Record<string, Text>;
  kinds: Record<string, Text>;
  projects: DesignProject[];
  lamp: { price: number; goal: number };
  news: { slug: string; title: Text; tag: Text; image: string; body: Text; project: string | null }[];
  landmarks: { id: string; title: Text; text: Text; project: string | null }[];
  banks: { bank: string; branch: string; swift: string; accounts: { currency: string; iban: string }[] }[];
  videos: { id: string; title: string; group: string }[];
}
interface DesignFaqs {
  faqs: { page: string; order: number; q: Text; a: Text }[];
}

const read = <T>(file: string): T => JSON.parse(readFileSync(join(__dirname, file), "utf8")) as T;
const data = read<DesignData>("design-data.json");
const faqs = read<DesignFaqs>("design-faqs.json");

/** The text in a locale, falling back to English, then Arabic. */
const tx = (t: Text, l: Locale) => t[l] || t.en || t.ar || "";
const html = (text: string) => text.split(/\n{2,}/).map((p) => `<p>${p.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</p>`).join("");

const LAMPS_SLUG = "qanadeel-al-aqsa";
const LAMP_UNIT: Record<Locale, { singular: string; plural: string }> = {
  ar: { singular: "قنديل", plural: "قناديل" },
  en: { singular: "lamp", plural: "lamps" },
  fr: { singular: "lampe", plural: "lampes" },
  tr: { singular: "kandil", plural: "kandil" },
  id: { singular: "lampu", plural: "lampu" },
  pt: { singular: "lâmpada", plural: "lâmpadas" },
  es: { singular: "lámpara", plural: "lámparas" },
  de: { singular: "Lampe", plural: "Lampen" },
};
const REGION_SLUG: Record<DesignProject["region"], string> = { quds: "region-al-quds", gaza: "region-gaza", palestine: "region-palestine" };

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD ?? "";
  if (!email) {
    console.log("admin: skipped (set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD to create one)");
    return;
  }
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    await prisma.user.update({ where: { email }, data: { role: "ADMIN" } });
    console.log(`admin: ${email} exists, role set to ADMIN (password unchanged)`);
    return;
  }
  if (password.length < 12) throw new Error("SEED_ADMIN_PASSWORD must be at least 12 characters");
  const now = new Date();
  await prisma.user.create({
    data: { email, name: process.env.SEED_ADMIN_NAME?.trim() || "Burak Admin", password: await bcrypt.hash(password, 12), role: "ADMIN", emailVerified: now, verifiedAt: now, registeredAt: now, preferredLang: "ar" },
  });
  console.log(`admin: created ${email}`);
}

async function seedSettings(monthlyIds: string[]) {
  if (!(await prisma.globalSettings.findFirst())) {
    /* Schema defaults (Stripe as the main gateway, PayFor on, team support on).
       Saudi PayFor routing stays off (BASE_PLAN decision 3). */
    await prisma.globalSettings.create({ data: { payforSaudiRoutingEnabled: false } });
    console.log("settings: GlobalSettings created");
  }
  if (!(await prisma.recurringPageSettings.findUnique({ where: { id: "public" } }))) {
    const configuration = { amounts: [20, 50, 100, 150, 200], byCurrency: {}, projectMode: monthlyIds.length ? "SELECTED" : "AUTO", projectIds: monthlyIds };
    await prisma.recurringPageSettings.create({ data: { id: "public", configuration, revision: randomUUID() } });
    console.log("settings: monthly page settings created");
  }
}

async function upsertCategory(slug: string, label: Text, extra: Partial<Prisma.CategoryCreateInput> = {}, order = 0) {
  const base = { name: tx(label, "ar"), slug, order, isActive: true, ...extra };
  const row = await prisma.category.upsert({ where: { slug }, create: base, update: base });
  await prisma.categoryTranslation.deleteMany({ where: { categoryId: row.id } });
  await prisma.categoryTranslation.createMany({ data: TRANSLATED.map((locale) => ({ categoryId: row.id, locale, name: tx(label, locale), slug })) });
  return row.id;
}

async function seedCategories() {
  const ids = new Map<string, string>();
  let order = 0;
  for (const [region, label] of Object.entries(data.regions)) ids.set(REGION_SLUG[region as DesignProject["region"]], await upsertCategory(REGION_SLUG[region as DesignProject["region"]], label, {}, order++));
  for (const [kind, label] of Object.entries(data.kinds)) {
    const slug = `type-${kind}`;
    ids.set(slug, await upsertCategory(slug, label, kind === "zakat" ? { pageTemplate: "zakat" } : {}, order++));
  }
  console.log(`categories: ${ids.size}`);
  return ids;
}

async function seedCampaigns(categories: Map<string, string>) {
  const ids = new Map<string, string>();
  for (const p of data.projects) {
    const lamps = p.slug === LAMPS_SLUG;
    const categoryIds = [categories.get(REGION_SLUG[p.region]), categories.get(`type-${p.kind}`)].filter((id): id is string => Boolean(id));
    const base = {
      title: tx(p.title, "ar"),
      description: tx(p.summary, "ar"),
      slug: p.slug,
      images: p.image ? [p.image] : [],
      isActive: true,
      isDeleted: false,
      priority: p.featured ? 1 : null,
      recommendedFrequency: p.monthly ? "monthly" : "once",
      ...(lamps
        ? {
            fundraisingMode: "SHARES",
            sharePriceUSD: data.lamp.price,
            suggestedShareCounts: { counts: [1, 5, 20, 50], cardCounts: [1, 5, 20] },
            shareLabels: LAMP_UNIT,
            goalType: "FIXED",
            targetAmount: data.lamp.price * data.lamp.goal,
          }
        : {
            fundraisingMode: "AMOUNT",
            suggestedDonations: { amounts: p.amounts, cardAmounts: p.amounts.slice(0, 3) },
            goalType: p.goal ? "FIXED" : "OPEN",
            targetAmount: p.goal ?? 0,
          }),
    };
    const row = await prisma.campaign.upsert({
      where: { slug: p.slug },
      create: { ...base, categories: { connect: categoryIds.map((id) => ({ id })) } },
      update: { ...base, categories: { set: categoryIds.map((id) => ({ id })) } },
    });
    await prisma.campaignTranslation.deleteMany({ where: { campaignId: row.id } });
    await prisma.campaignTranslation.createMany({
      data: TRANSLATED.map((locale) => ({ campaignId: row.id, locale, title: tx(p.title, locale), description: tx(p.summary, locale), slug: p.slug })),
    });
    ids.set(p.slug, row.id);

    /* "Urgent" on the site means an active urgent banner points at the campaign.
       Seeded banners have no placements, so they show nowhere until an editor
       places them. */
    if (p.urgent) {
      const banner = { title: tx(p.title, "ar"), campaignId: row.id, isActive: true, tone: "navy", placements: [] };
      await prisma.urgentBanner.upsert({ where: { slug: `urgent-${p.slug}` }, create: { slug: `urgent-${p.slug}`, ...banner }, update: banner });
    }
  }
  console.log(`campaigns: ${ids.size}`);
  return ids;
}

async function upsertPostCategory(slug: string, name: Text) {
  const base = { name: slug, title: tx(name, "ar"), slug };
  const row = await prisma.postCategory.upsert({ where: { slug }, create: base, update: base });
  await prisma.postCategoryTranslation.deleteMany({ where: { categoryId: row.id } });
  await prisma.postCategoryTranslation.createMany({ data: TRANSLATED.map((locale) => ({ categoryId: row.id, locale, name: tx(name, locale), title: tx(name, locale), slug })) });
  return row.id;
}

async function upsertPost(slug: string, categoryId: string, title: Text, description: Text, body: Text, image: string | null, campaignIds: string[]) {
  const base = { title: tx(title, "ar"), description: tx(description, "ar"), content: html(tx(body, "ar")), image, slug, published: true, categoryId, campaignIds };
  const row = await prisma.post.upsert({ where: { slug }, create: base, update: base });
  await prisma.postTranslation.deleteMany({ where: { postId: row.id } });
  await prisma.postTranslation.createMany({
    data: TRANSLATED.map((locale) => ({ postId: row.id, locale, title: tx(title, locale), description: tx(description, locale), content: html(tx(body, locale)), slug })),
  });
}

async function seedPosts(campaigns: Map<string, string>) {
  const newsLabel: Text = { ar: "الأخبار", en: "News", fr: "Actualités", tr: "Haberler", id: "Berita", pt: "Notícias", es: "Noticias", de: "Nachrichten" };
  const landmarksLabel: Text = { ar: "معالم الأقصى", en: "Al-Aqsa landmarks", fr: "Lieux d'Al-Aqsa", tr: "Aksa'nın simgeleri", id: "Situs Al-Aqsa", pt: "Locais de Al-Aqsa", es: "Lugares de Al-Aqsa", de: "Orte der Al-Aqsa" };
  const news = await upsertPostCategory("news", newsLabel);
  const landmarks = await upsertPostCategory("quds-landmarks", landmarksLabel);
  const linked = (slug: string | null) => (slug && campaigns.get(slug) ? [campaigns.get(slug)!] : []);
  for (const n of data.news) await upsertPost(n.slug, news, n.title, n.body, n.body, n.image, linked(n.project));
  for (const l of data.landmarks) await upsertPost(l.id, landmarks, l.title, l.text, l.text, null, linked(l.project));
  console.log(`posts: ${data.news.length} news, ${data.landmarks.length} landmarks`);
}

async function seedFaqs() {
  let created = 0;
  for (const f of faqs.faqs) {
    const question = tx(f.q, "ar");
    const existing = await prisma.faq.findFirst({ where: { page: f.page, question } });
    const row = existing
      ? await prisma.faq.update({ where: { id: existing.id }, data: { answer: tx(f.a, "ar"), order: f.order, isActive: true } })
      : await prisma.faq.create({ data: { page: f.page, question, answer: tx(f.a, "ar"), order: f.order, isActive: true } });
    if (!existing) created++;
    await prisma.faqTranslation.deleteMany({ where: { faqId: row.id } });
    await prisma.faqTranslation.createMany({ data: TRANSLATED.map((locale) => ({ faqId: row.id, locale, question: tx(f.q, locale), answer: tx(f.a, locale) })) });
  }
  console.log(`faqs: ${faqs.faqs.length} (${created} new)`);
}

async function seedBanks() {
  let order = 0;
  for (const b of data.banks) {
    const slug = b.bank.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const base = { name: b.bank, branch: b.branch, swift: b.swift, holder: SITE_CONTACT.legalName, order: order++, isActive: true };
    const row = await prisma.bankAccount.upsert({ where: { slug }, create: { slug, ...base }, update: base });
    await prisma.bankAccountCurrency.deleteMany({ where: { bankAccountId: row.id } });
    await prisma.bankAccountCurrency.createMany({ data: b.accounts.map((a) => ({ bankAccountId: row.id, code: a.currency === "TL" ? "TRY" : a.currency, iban: a.iban })) });
  }
  console.log(`bank accounts: ${data.banks.length}`);
}

async function seedVideos() {
  let order = 0;
  for (const v of data.videos) {
    const slug = `yt-${v.id}`.toLowerCase();
    const base = { type: "FIELD" as const, title: v.title, youtubeId: v.id, url: `https://www.youtube.com/watch?v=${v.id}`, thumbnail: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, regionKey: "quds", order: order++, isActive: true };
    await prisma.video.upsert({ where: { slug }, create: { slug, ...base }, update: base });
  }
  console.log(`videos: ${data.videos.length}`);
}

async function main() {
  await prisma.$runCommandRaw({ ping: 1 });
  await seedAdmin();
  const categories = await seedCategories();
  const campaigns = await seedCampaigns(categories);
  const monthly = data.projects.filter((p) => p.monthly).map((p) => campaigns.get(p.slug)).filter((id): id is string => Boolean(id));
  await seedSettings(monthly);
  await seedPosts(campaigns);
  await seedFaqs();
  await seedBanks();
  await seedVideos();
  console.log("seed: done");
}

main()
  .catch((error) => {
    console.error("seed failed:", error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
