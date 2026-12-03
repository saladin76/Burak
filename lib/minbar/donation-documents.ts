import "server-only";
import { prisma } from "@/lib/prisma";
import { ensureDonationDocuments } from "@/lib/certificates/issue";
import { receiptPagesFor, thanksDocumentFor, waqfDocumentsFor, type ReceiptDocument, type ThanksDocument, type WaqfDocument } from "@/lib/certificates/documents";
import { donationAccess } from "@/lib/certificates/http";
import { parseDonationDocumentPathToken } from "@/lib/donations/access-token-link";

/**
 * Everything the `/documents` page renders for one donation (docs/PORT_PLAN.md,
 * decision 6), behind the same rule as the receipt and certificate pages and
 * the PDF endpoints (`donationAccess`): the signed-in owner, a revenue user,
 * or the holder of the donation's access token (`?t=`). The donation id alone
 * opens nothing.
 *
 * Access is checked before anything is issued, so an unauthorised request
 * never creates records. The documents come from the same loaders as the
 * standalone pages (`lib/certificates/documents.ts`), so the sheets match the
 * PDFs and the emailed attachments.
 */

export type DonationDocuments =
  | { state: "denied" }
  /** Allowed, but the payment is not confirmed yet: nothing is issued before it is. */
  | { state: "pending" }
  | {
      state: "ready";
      donationId: string;
      /** The token that opened the page, carried on to the PDF links. */
      token: string | undefined;
      receipt: ReceiptDocument[];
      thanks: ThanksDocument;
      waqf: WaqfDocument[];
      /** Gift lines: each has its own gift certificate (PDF only). */
      gifts: Array<{ id: string; recipientName: string }>;
    };

/**
 * `donation` is the id, or the `<id>-<token>` form the WhatsApp document
 * buttons carry (`donationDocumentPathToken`); `queryToken` is the `?t=` value.
 */
export async function readDonationDocuments(donation: string | undefined, queryToken: string | undefined): Promise<DonationDocuments> {
  const parsed = donation ? parseDonationDocumentPathToken(donation) : null;
  if (!parsed) return { state: "denied" };
  const donationId = parsed.donationId;
  const token = queryToken || parsed.token || undefined;
  const access = await donationAccess(donationId, token);
  if (!access.allowed) return { state: "denied" };

  const docs = await ensureDonationDocuments(donationId);
  if (!docs) return { state: "pending" };

  const [receipt, thanks, waqf, gifts] = await Promise.all([
    receiptPagesFor(docs),
    thanksDocumentFor(docs),
    waqfDocumentsFor(docs),
    prisma.donationItem.findMany({ where: { donationId: docs.donationId, giftRecipientName: { not: null } }, select: { id: true, giftRecipientName: true } }),
  ]);
  return {
    state: "ready",
    donationId: docs.donationId,
    token,
    receipt,
    thanks,
    waqf,
    gifts: gifts.filter((g) => Boolean(g.giftRecipientName)).map((g) => ({ id: g.id, recipientName: g.giftRecipientName! })),
  };
}
