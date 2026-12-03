import { SITE_COLORS, SITE_FONTS, logoFor } from "@/lib/site-config";
import type { CSSProperties } from "react";
import type { ReceiptCopy, ReceiptOrgData } from "@/lib/certificates/copy-defaults";
import { GivingRings, Khatam } from "./motifs";

/**
 * The donation receipt, drawn as the design's `Receipt.tsx`: a petrol header
 * band with the giving rings, the receipt title and number and the white
 * wordmark; the donation facts; the line table on a pale teal head; the
 * total; the signature strip and verification code; and a dark petrol foot
 * with the association's registration data.
 *
 * An accounting document, not a web card: no slogans and no emotional copy
 * (the thank-you certificate is the place for those).
 *
 * Responsive to its own width (container query `rcp`), so it also works as
 * the scaled preview inside the success page.
 */

export interface ReceiptLine {
  title: string;
  /** Donation kind: project / zakat / waqf / recurring  each is accounted differently. */
  kind: string;
  /** Formatted amount in the receipt's one currency. */
  amount: string;
}

export interface ReceiptSheetProps {
  copy: ReceiptCopy;
  org: ReceiptOrgData;
  receiptNo: string;
  issueDate: string;
  payMethod: string;
  payStatus: string;
  donorName: string;
  donorContact: string;
  lines: ReceiptLine[];
  totalAmount: string;
  amountInWords?: string;
  verifyCode: string;
  /** "1 / 2" on the donor-language copy, "2 / 2" on the Turkish, "1 / 1" alone. */
  copyOf: string;
  /** Shown only on the donor-language copy of a bilingual receipt. */
  pairNote: string;
  dir: "rtl" | "ltr";
  assetBase?: string;
}

const T = SITE_COLORS.ramps.teal;
const S = SITE_COLORS.ramps.stone;
const C = {
  ink: T[900],
  muted: SITE_COLORS.muted,
  success: SITE_COLORS.success,
  line: S[200],
  line2: S[100],
  head: T[50],
};
const HEADING = SITE_FONTS.stack.heading;
const BODY = SITE_FONTS.stack.body;
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
/** The design's header rings: the identity waves fading to white. */
const HEAD_RINGS = [...SITE_COLORS.waves.slice(1), SITE_COLORS.white];

const PAD = 40;
const GRID = "34px minmax(0,1fr) 116px 140px";
const cell: CSSProperties = { padding: "12px 10px" };
const label: CSSProperties = { fontSize: 11, fontWeight: 500, color: C.muted };
const value: CSSProperties = { fontSize: 14, fontWeight: 700, color: C.ink };
const th: CSSProperties = { padding: "10px", fontSize: 11.5, fontWeight: 700, color: C.ink };

export default function ReceiptSheet(props: ReceiptSheetProps) {
  const { copy, org, lines, dir, assetBase = "" } = props;
  const logo = `${assetBase}${logoFor(dir === "rtl" ? "ar" : "en", true)}`;

  return (
    <div
      className="rcp-sheet"
      dir={dir}
      style={{ position: "relative", width: "100%", maxWidth: 810, margin: "0 auto", background: SITE_COLORS.white, boxShadow: "0 30px 80px -40px rgba(0, 61, 85, .6)", containerType: "inline-size", containerName: "rcp", overflow: "hidden", fontFamily: BODY, lineHeight: 1.5, color: C.ink, boxSizing: "border-box", fontVariantNumeric: "tabular-nums" }}
    >
      {/* Header band in the identity colour, with the giving rings. */}
      <div className="rcp-head" style={{ position: "relative", display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", alignItems: "start", gap: 24, padding: `${PAD - 4}px ${PAD}px ${PAD}px`, background: SITE_COLORS.action, color: SITE_COLORS.white, overflow: "hidden" }}>
        <GivingRings palette={HEAD_RINGS} opacity={0.45} style={{ position: "absolute", top: "-45%", insetInlineEnd: "-18%", width: "70%" }} />
        <div className="rcp-idbox" style={{ position: "relative", display: "grid", justifyItems: "start", gap: 4, minWidth: 0 }}>
          <span style={{ fontFamily: HEADING, fontSize: "clamp(26px,5cqw,40px)", fontWeight: 700, lineHeight: 1.15 }}>{copy.docTitle}</span>
          <span dir="ltr" style={{ unicodeBidi: "isolate", fontSize: 11, fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase", color: T[100] }}>{copy.docTitleLatin}</span>
          <span style={{ marginTop: 14, display: "inline-flex", alignItems: "baseline", gap: 6, flexWrap: "wrap", padding: "6px 16px", borderRadius: 999, background: "rgba(255,255,255,.15)", fontSize: 13 }}>
            {copy.receiptNoLabel}: <b dir="ltr" style={{ unicodeBidi: "isolate", fontFamily: MONO, fontSize: 15, fontWeight: 700 }}>{props.receiptNo}</b>
          </span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- letterhead */}
        <img src={logo} alt={copy.orgName} style={{ position: "relative", height: "clamp(70px,14cqw,116px)", width: "auto" }} />
      </div>

      <div style={{ padding: `${PAD - 12}px ${PAD}px 0` }}>
        {/* The donation's facts. */}
        <div className="rcp-band" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 16, paddingBottom: 16 }}>
          <div className="rcp-cell" style={{ display: "grid", gap: 2 }}>
            <span style={label}>{copy.dateLabel}</span>
            <b dir="ltr" style={{ ...value, unicodeBidi: "isolate", textAlign: dir === "rtl" ? "right" : "left" }}>{props.issueDate}</b>
          </div>
          <div className="rcp-cell" style={{ display: "grid", gap: 2 }}>
            <span style={label}>{copy.methodLabel}</span>
            <b style={value}>{props.payMethod}</b>
          </div>
          <div className="rcp-cell" style={{ display: "grid", gap: 2 }}>
            <span style={label}>{copy.statusLabel}</span>
            <span style={{ ...value, justifySelf: "start", display: "inline-flex", alignItems: "center", gap: 6, color: C.success }}>
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 7" /></svg>
              {props.payStatus}
            </span>
          </div>
        </div>

        <div className="rcp-band" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16, paddingBottom: 22, borderBottom: `1px solid ${C.line}` }}>
          <div className="rcp-cell" style={{ display: "grid", gap: 2 }}>
            <span style={label}>{copy.donorLabel}</span>
            <b style={{ ...value, fontSize: "clamp(15px,2.2cqw,18px)", overflowWrap: "anywhere" }}>{props.donorName}</b>
          </div>
          <div className="rcp-cell" style={{ display: "grid", gap: 2 }}>
            <span style={label}>{copy.donorRefLabel}</span>
            <b dir="ltr" style={{ ...value, unicodeBidi: "isolate", textAlign: dir === "rtl" ? "right" : "left", fontSize: 13, color: C.muted, overflowWrap: "anywhere" }}>{props.donorContact}</b>
          </div>
        </div>

        {lines.length ? (
          <div style={{ marginTop: 26 }}>
            <div className="rcp-thead" style={{ display: "grid", gridTemplateColumns: GRID, background: C.head, borderRadius: 8 }}>
              <span style={{ ...th, textAlign: "center" }}>#</span>
              <span style={th}>{copy.colItem}</span>
              <span className="rcp-kind" style={th}>{copy.colType}</span>
              <span style={{ ...th, textAlign: "end" }}>{copy.colAmount}</span>
            </div>
            {lines.map((ln, i) => (
              <div key={i} className="rcp-trow" style={{ display: "grid", gridTemplateColumns: GRID, borderBottom: `1px solid ${C.line2}` }}>
                <span style={{ ...cell, textAlign: "center", fontSize: 12, color: C.muted }}>{i + 1}</span>
                <span style={{ ...cell, fontSize: 14, fontWeight: 600, overflowWrap: "anywhere" }}>{ln.title}</span>
                <span className="rcp-kind" style={{ ...cell, fontSize: 12.5, color: C.muted }}>{ln.kind}</span>
                <b dir="ltr" style={{ ...cell, unicodeBidi: "isolate", textAlign: dir === "rtl" ? "left" : "right", fontSize: 14, fontWeight: 700, whiteSpace: "nowrap" }}>{ln.amount}</b>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: "grid", justifyItems: "center", gap: 6, marginTop: 26, padding: "28px 22px", borderRadius: 8, background: C.head, textAlign: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.ink }}>{copy.emptyTitle}</span>
            <span style={{ maxWidth: "100%", fontSize: 11.5, color: C.muted, textWrap: "pretty" }}>{copy.emptyHint}</span>
          </div>
        )}

        {/* The total. */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 16, padding: "20px 10px 4px" }}>
          <div style={{ display: "grid", gap: 2, justifyItems: "end", textAlign: "end" }}>
            <b style={{ fontSize: 14, fontWeight: 700, color: C.muted }}>{copy.totalLabel}</b>
            {props.amountInWords ? (
              <span style={{ fontSize: 11.5, color: C.muted }}>
                {copy.wordsLabel} {props.amountInWords}
              </span>
            ) : null}
          </div>
          <b dir="ltr" style={{ unicodeBidi: "isolate", fontFamily: HEADING, fontSize: "clamp(24px,4cqw,34px)", fontWeight: 700, lineHeight: 1.2, color: C.ink, whiteSpace: "nowrap" }}>{props.totalAmount}</b>
        </div>

        {/* Signature strip: space for the official stamp, and the accountant. */}
        <div className="rcp-sign" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "end", gap: 24, padding: "26px 0 8px" }}>
          <div style={{ display: "grid", gap: 7, justifyItems: "center" }}>
            {/* Space for the official stamp and signature, applied by hand. */}
            <span aria-hidden="true" style={{ display: "block", height: 72 }} />
            <span style={{ width: "86%", borderBottom: `1px solid ${S[300]}` }} />
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700 }}>
              <Khatam size={14} />
              {copy.signatureLabel}
            </span>
          </div>
          <div style={{ display: "grid", gap: 7, justifyItems: "center", alignContent: "end" }}>
            <span style={{ fontSize: 11.5, color: C.muted }}>{copy.accountantLabel}</span>
            <span style={{ width: "86%", borderBottom: `1px solid ${S[300]}` }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: C.ink }}>{copy.orgName}</span>
          </div>
        </div>

        {/* Legal note and the verification code. */}
        <div className="rcp-foot" style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 18, padding: "18px 0 26px", borderTop: `1px solid ${C.line}`, marginTop: 14 }}>
          <p style={{ margin: 0, fontSize: 11, lineHeight: 1.8, color: C.muted }}>{copy.legalNote}</p>
          <span style={{ justifySelf: "end", display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 8, border: `1px solid ${C.line}`, background: S[50], whiteSpace: "nowrap" }}>
            <Khatam size={22} color={T[500]} />
            <span style={{ display: "grid", gap: 1, textAlign: "start" }}>
              <span style={{ fontSize: 9.5, color: C.muted }}>{copy.verifyLabel}</span>
              <b dir="ltr" style={{ unicodeBidi: "isolate", fontFamily: MONO, fontSize: 12, fontWeight: 700, letterSpacing: ".04em", color: C.ink }}>{props.verifyCode}</b>
            </span>
          </span>
        </div>
      </div>

      {/* The association's registration data. */}
      <div style={{ display: "grid", gap: 6, padding: `14px ${PAD}px 16px`, background: SITE_COLORS.navy, color: T[100], fontSize: 10.5 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "4px 16px" }}>
          <span lang="tr" dir="ltr" style={{ unicodeBidi: "isolate", fontWeight: 600, color: SITE_COLORS.white }}>{org.orgLegalName}</span>
          {org.taxNo ? (
            <span>
              {copy.taxLabel}: <b dir="ltr" style={{ unicodeBidi: "isolate", fontWeight: 600, color: SITE_COLORS.white }}>{org.taxNo}</b>
            </span>
          ) : null}
        </div>
        <div dir="ltr" style={{ display: "flex", flexWrap: "wrap", gap: "2px 20px" }}>
          <span>{org.orgAddress}</span>
          <span>{org.orgContact}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 12, paddingTop: 6, marginTop: 2, borderTop: `1px solid ${T[800]}`, fontSize: 9.5 }}>
          <span dir="ltr" style={{ unicodeBidi: "isolate", textAlign: dir === "rtl" ? "right" : "left" }}>{props.pairNote}</span>
          <span dir="ltr" style={{ unicodeBidi: "isolate", fontWeight: 700, whiteSpace: "nowrap" }}>{props.copyOf}</span>
        </div>
      </div>
    </div>
  );
}

/** The template's container-query rules, shared by the print page and the PDF. */
export const RECEIPT_RESPONSIVE_CSS = `
@container rcp (max-width: 640px) {
  .rcp-head { grid-template-columns: minmax(0,1fr) !important; padding: 28px 22px !important; }
  .rcp-head > img { grid-row: 1; }
  .rcp-band { grid-template-columns: minmax(0,1fr) !important; gap: 10px !important; }
  .rcp-sign { grid-template-columns: minmax(0,1fr) !important; gap: 34px !important; }
  .rcp-foot { grid-template-columns: minmax(0,1fr) !important; }
  .rcp-foot > span { justify-self: start !important; }
  .rcp-thead, .rcp-trow { grid-template-columns: 28px minmax(0,1fr) 92px !important; }
  .rcp-kind { display: none !important; }
}`;
