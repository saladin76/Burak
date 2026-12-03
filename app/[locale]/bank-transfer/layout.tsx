import { siteName } from "@/lib/site-config";
import LegacyMessages from "@/components/minbar/LegacyMessages";
import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import { LOCALE_SEO, type Locale } from "@/lib/seo";

/**
 * Partial by design: the lookup below already falls back to `en`, and the
 * locales added with the Minbar port have no hand-written copy for this page
 * yet. A full `Record` would force placeholder text into 11 languages, which is
 * worse for search than the English fallback.
 */
type PageSeo = { title: string; description: string };
const n = siteName;
const BANK_TRANSFER_SEO: { en: PageSeo } & Partial<Record<Locale, PageSeo>> = {
  ar: {
    title: `التبرع عبر التحويل البنكي | ${n("ar")}`,
    description: `اطّلع على الحسابات البنكية لـ${n("ar")} وتبرع بأمان عبر التحويل البنكي لدعم مشاريع القدس وغزة.`,
  },
  en: {
    title: `Donate by Bank Transfer | ${n("en")}`,
    description: `View the ${n("en")} bank accounts and complete your donation safely by bank transfer to support our projects for Al-Quds and Gaza.`,
  },
  fr: {
    title: `Faire un don par virement bancaire | ${n("fr")}`,
    description: `Consultez les comptes bancaires de la ${n("fr")} et effectuez votre don en toute sécurité par virement bancaire.`,
  },
  tr: {
    title: `Banka Havalesi ile Bağış | ${n("tr")}`,
    description: `${n("tr")} banka hesaplarını görüntüleyin ve projelerimize güvenle havale yoluyla bağış yapın.`,
  },
  id: {
    title: `Donasi melalui Transfer Bank | ${n("id")}`,
    description: `Lihat rekening bank ${n("id")} dan selesaikan donasi Anda dengan aman melalui transfer bank.`,
  },
  pt: {
    title: `Doar por transferência bancária | ${n("pt")}`,
    description: `Veja as contas bancárias da ${n("pt")} e conclua a sua doação com segurança por transferência bancária.`,
  },
  es: {
    title: `Donar por transferencia bancaria | ${n("es")}`,
    description: `Consulta las cuentas bancarias de la ${n("es")} y completa tu donación de forma segura mediante transferencia bancaria.`,
  },
  de: {
    title: `Per Banküberweisung spenden | ${n("de")}`,
    description: `Sieh dir die Bankkonten der ${n("de")} an und schließe deine Spende sicher per Banküberweisung ab.`,
  },
};

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = (rawLocale in LOCALE_SEO ? rawLocale : "en") as Locale;
  const seo = BANK_TRANSFER_SEO[locale] ?? BANK_TRANSFER_SEO.en;

  return buildManagedPageMetadata("legacyBankTransfer", locale, {
    title: seo.title,
    description: seo.description,
    path: "/bank-transfer",
    keywords: LOCALE_SEO[locale].keywords,
  });
}

export default async function BankTransferLayout({ children, params }: Props) {
  const { locale } = await params;
  return <LegacyMessages locale={locale}>{children}</LegacyMessages>;
}
