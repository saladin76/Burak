import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { miaPath } from "@/lib/minbar/routes";
import { readDonationDocuments } from "@/lib/minbar/donation-documents";
import { withDonationToken } from "@/lib/donations/access-token";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import PageHero from "@/components/brand/PageHero";
import DocsView, { type DocsTab } from "@/components/brand/DocsView";
import ReceiptSheet, { RECEIPT_RESPONSIVE_CSS } from "@/components/minbar/certificates/ReceiptSheet";
import ThanksCertificate from "@/components/minbar/certificates/ThanksCertificate";
import WaqfCertificateSheet from "@/components/minbar/certificates/WaqfCertificateSheet";

interface Props {
  params: Promise<{ locale: string }>;
  /** `donation`: the donation id; `t`: the guest's access token; `doc`: the tab to open (index). */
  searchParams: Promise<{ donation?: string; t?: string; doc?: string }>;
}

export const dynamic = "force-dynamic";

const NAMESPACES = ["Brand", "BrandDocs"] as const;

/* Print rules of the standalone pages: `/receipt/[id]`, `/certificates/thanks/[id]`, `/certificates/waqf/[id]`. */
const RECEIPT_PRINT_CSS = `
.rcp-page + .rcp-page { margin-top: 28px; }
@media print {
  @page { size: A4 portrait; margin: 8mm; }
  .rcp-page { break-after: page; }
  .rcp-page:last-child { break-after: auto; }
  .rcp-page + .rcp-page { margin-top: 0; }
  .rcp-sheet { width: 194mm !important; max-width: none !important; margin: 0 !important; box-shadow: none !important; break-inside: avoid; }
}`;
const THANKS_PRINT_CSS = `
@media print {
  @page { size: A4 landscape; margin: 0; }
  .cert-sheet { box-shadow: none !important; margin: 0 !important; width: 296mm !important; height: 209mm !important; max-width: none !important; aspect-ratio: auto !important; break-inside: avoid; overflow: hidden; }
  .cert-body { grid-template-rows: auto auto 1fr auto !important; }
  .cert-main { align-content: center !important; }
}`;
const WAQF_PRINT_CSS = `
@media print {
  @page { size: A4 landscape; margin: 4mm; }
  .waqf-pair { width: 289mm !important; height: 202mm !important; grid-template-columns: 1fr 1fr !important; max-width: none !important; aspect-ratio: auto !important; margin: 0 !important; padding: 0 !important; box-shadow: none !important; align-items: center !important; break-inside: avoid; overflow: hidden; }
  .waqf-pair > .waqf-sheet { grid-column: 1 !important; grid-row: 1 !important; }
  .waqf-pair > .waqf-back { grid-column: 2 !important; grid-row: 1 !important; }
}`;
const WAQF_SCREEN_CSS = `
@media screen and (max-width: 760px) {
  .waqf-pair { grid-template-columns: minmax(0,1fr) !important; aspect-ratio: auto !important; gap: 26px !important; padding: 16px !important; }
  .waqf-pair > .waqf-sheet { grid-column: 1 !important; grid-row: 1 !important; }
  .waqf-pair > .waqf-back { grid-column: 1 !important; grid-row: 2 !important; }
}`;

/** Per-donor, reachable only with the donation's token or session: never indexed. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "BrandDocs" });
  return { title: t("title"), robots: { index: false, follow: false } };
}

/**
 * The donation documents page, built from the approved design
 * (`app/[lang]/documents/page.tsx` + `components/DocsView.tsx`) around the real
 * documents of one donation: `/documents?donation=<id>&t=<token>`
 * (docs/PORT_PLAN.md, decision 6).
 *
 * Access is the receipt and certificate pages' rule (`donationAccess`): the
 * owner's session, a revenue user, or the donation's token; anything else is a
 * 404. The sheets are the same components and loaders as those pages and the
 * PDFs, rendered in the language the donation was made in.
 */
export default async function DocumentsPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { donation, t: queryToken, doc } = await searchParams;
  const [t, tb] = await Promise.all([getTranslations({ locale, namespace: "BrandDocs" }), getTranslations({ locale, namespace: "Brand" })]);

  const hero = <PageHero home={{ href: miaPath("home", locale), label: tb("common.home") }} title={t("title")} kicker={t("kicker")} />;
  const notice = (text: string) => (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      {hero}
      <section className="mx-auto max-w-6xl px-5 pt-10">
        <p className="rounded-2xl border border-accent-300 bg-accent-100/70 p-4 text-center font-semibold text-accent-700">{text}</p>
      </section>
    </MinbarMessages>
  );

  if (!donation) return notice(t("missing"));
  const docs = await readDonationDocuments(donation, queryToken);
  if (docs.state === "denied") notFound();
  if (docs.state === "pending") return notice(t("pending"));

  const tCart = await getTranslations({ locale, namespace: "cart" });
  const { thanks, receipt, waqf, gifts, donationId, token } = docs;

  const tabs: DocsTab[] = [
    {
      key: "receipt",
      label: t("receipt"),
      pdfHref: withDonationToken(`/api/receipts/${donationId}`, token),
      printCss: RECEIPT_PRINT_CSS,
      node: receipt.map((page) => (
        <div key={page.locale} className="rcp-page" lang={page.locale} dir={page.dir}>
          <ReceiptSheet
            copy={page.copy}
            org={page.org}
            receiptNo={page.receiptNo}
            issueDate={page.issueDate}
            payMethod={page.payMethod}
            payStatus={page.payStatus}
            donorName={page.donorName}
            donorContact={page.donorContact}
            lines={page.lines}
            totalAmount={page.totalAmount}
            verifyCode={page.verifyCode}
            copyOf={page.copyOf}
            pairNote={page.pairNote}
            dir={page.dir}
          />
        </div>
      )),
    },
    {
      key: "certificate",
      label: t("certificate"),
      pdfHref: withDonationToken(`/api/certificates/thanks/${donationId}`, token),
      printCss: THANKS_PRINT_CSS,
      node: (
        <div lang={thanks.locale}>
          <ThanksCertificate donorName={thanks.donorName} copy={thanks.copy} verse={thanks.verse} duaVerse={thanks.duaVerse} dir={thanks.dir} />
        </div>
      ),
    },
    ...waqf.map((w, i) => ({
      key: `waqf-${w.certificateId}`,
      label: `${w.unit === "meter" ? tCart("meterCertName") : tCart("shareCertName")}${waqf.length > 1 ? ` ${i + 1}` : ""}`,
      pdfHref: withDonationToken(`/api/certificates/waqf/${w.certificateId}`, token),
      printCss: WAQF_PRINT_CSS,
      node: (
        <div lang={w.locale}>
          <WaqfCertificateSheet
            unit={w.unit}
            count={w.count}
            total={w.total}
            donorName={w.donorName}
            onBehalf={w.onBehalf}
            giftFrom={w.giftFrom}
            hideTotal={w.hideTotal}
            certNo={w.certNo}
            certDate={w.certDate}
            copy={w.copy}
            locale={w.locale}
            dir={w.dir}
          />
        </div>
      ),
    })),
  ];

  const first = receipt[0];

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      {hero}
      <section className="docs-wrap mx-auto max-w-6xl px-5 pt-10">
        <DocsView
          tabs={tabs}
          initial={Number(doc) || 0}
          base={RECEIPT_RESPONSIVE_CSS + WAQF_SCREEN_CSS}
          extra={gifts.map((g) => ({
            key: g.id,
            label: `${t("gift")} — ${g.recipientName}`,
            href: withDonationToken(`/api/gifts/${g.id}/certificate`, token),
          }))}
          footer={
            first ? (
              <>
                {t("total")}:{" "}
                <b className="num text-teal-900" dir="ltr">
                  {first.totalAmount}
                </b>{" "}
                · {t("ref")}:{" "}
                <b className="font-mono" dir="ltr">
                  {first.receiptNo}
                </b>
              </>
            ) : null
          }
        />
      </section>
    </MinbarMessages>
  );
}
