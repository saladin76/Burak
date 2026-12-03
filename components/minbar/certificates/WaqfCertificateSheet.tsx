import { SITE_COLORS, SITE_CONFIG, SITE_FONTS, logoFor, siteName } from "@/lib/site-config";
import type { CSSProperties } from "react";
import type { WaqfCopy } from "@/lib/certificates/copy-defaults";
import { giftFromLabel } from "@/lib/certificates/gift-label";
import { CERTIFICATE_GROUND, CERTIFICATE_PAPER } from "./sheet-style";
import { CertificateFrame, CertificateSeal, GivingRings, OrnamentDivider, sealLabel } from "./motifs";

/**
 * The waqf certificate. One A4 landscape sheet, two panels side by side: the
 * certificate face, drawn in the Burak identity of the design's
 * `Certificate.tsx` (stone paper, giving rings, double petrol frame with
 * khatam corners, Reem Kufi title, seal), and the foundation's presentation
 * on the other. The pair stays `ltr` so the panels keep their printed order;
 * each panel reads in the edition's direction.
 *
 * Arabic editions set the Arabic unit title; every other language sets the
 * "Certificate" eyebrow, then the unit. The English and Turkish wording is
 * the association's printed certificates verbatim (i18n `certificates`).
 *
 * Like the thank-you sheet this takes no hooks: strings come from the caller
 * so the same markup serves the site, the print page and the PDF.
 */

export interface WaqfCertificateSheetProps {
  unit: "share" | "meter";
  count: number;
  /** Formatted total, e.g. "$1,500". */
  total: string;
  donorName: string;
  onBehalf: string;
  /** A gifted waqf: the donor, credited on a small "Gifted by" line. */
  giftFrom?: string;
  /** A gift whose donor asked not to show the value: the count stays, the amount goes. */
  hideTotal?: boolean;
  /** The issued number  or a marked preview value before payment. */
  certNo: string;
  certDate: string;
  details?: string;
  copy: WaqfCopy;
  /** `ar` sets the Arabic unit title. */
  locale: string;
  dir: "rtl" | "ltr";
  /** Hide the presentation panel (the success-page preview shows the face only). */
  faceOnly?: boolean;
  assetBase?: string;
}

const T = SITE_COLORS.ramps.teal;
const S = SITE_COLORS.ramps.stone;
const HEADING = SITE_FONTS.stack.heading;
const SANS = SITE_FONTS.stack.body;
const SERIF = SITE_FONTS.stack.verse;
const INK = T[900];
const RULE = S[300];

const label: CSSProperties = { fontFamily: SANS, fontSize: "clamp(8px,1.5cqw,13px)", fontWeight: 500, color: SITE_COLORS.muted, whiteSpace: "nowrap" };
const box = (size: string): CSSProperties => ({
  minWidth: "13cqw",
  minHeight: "4.2cqw",
  padding: "0 6px",
  border: `1px solid ${T[300]}`,
  borderRadius: "0.8cqw",
  background: SITE_COLORS.white,
  display: "grid",
  placeItems: "center",
  fontFamily: SANS,
  fontWeight: 700,
  fontSize: size,
  color: INK,
});
const line: CSSProperties = { fontFamily: SANS, fontSize: "clamp(8px,1.65cqw,14px)", fontWeight: 500, color: INK };
const foot: CSSProperties = { fontFamily: SANS, fontSize: "clamp(8px,1.55cqw,13px)", fontWeight: 600, color: INK };

export default function WaqfCertificateSheet({
  unit,
  count,
  total,
  donorName,
  onBehalf,
  giftFrom,
  hideTotal = false,
  certNo,
  certDate,
  details,
  copy,
  locale,
  dir,
  faceOnly = false,
  assetBase = "",
}: WaqfCertificateSheetProps) {
  const isShare = unit === "share";
  const showArabicTitle = locale === "ar";
  const endowedLine = isShare ? copy.endowedShares : copy.endowedMeters;
  const countLabel = isShare ? copy.countShares : copy.countMeters;
  /* The two units keep distinct title colours: a share in the logo's
     turquoise, a metre in its dark petrol. */
  const titleColor = isShare ? SITE_COLORS.action : INK;

  return (
    <div
      className="waqf-pair"
      style={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: faceOnly ? "minmax(0,1fr)" : "1fr 1fr",
        alignItems: "center",
        gap: "3%",
        width: "100%",
        maxWidth: 1200,
        margin: "0 auto",
        padding: "1.6%",
        boxSizing: "border-box",
        background: SITE_COLORS.white,
        direction: "ltr",
      }}
    >
      <div
        className="waqf-sheet"
        dir={dir}
        style={{
          position: "relative",
          width: "100%",
          gridColumn: 1,
          aspectRatio: "845/1178",
          height: "auto",
          containerType: "inline-size",
          boxSizing: "border-box",
          overflow: "hidden",
          background: CERTIFICATE_PAPER,
        }}
      >
        <div aria-hidden="true" style={CERTIFICATE_GROUND} />
        <GivingRings opacity={0.26} style={{ position: "absolute", bottom: "-22%", insetInlineEnd: "-34%", width: "100%" }} />
        <GivingRings opacity={0.14} rings={5} style={{ position: "absolute", top: "-14%", insetInlineStart: "-24%", width: "58%" }} />
        <CertificateFrame ground={CERTIFICATE_PAPER} scale={1.414} />

        <div style={{ position: "absolute", inset: "7% 9%", display: "grid", gridTemplateColumns: "minmax(0,1fr)", gridTemplateRows: "auto auto auto 1fr auto", padding: "2.4% 2% 1%", boxSizing: "border-box", textAlign: "center", color: INK }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
            <span style={{ display: "grid", gap: 4, justifyItems: "center" }}>
              <span style={label}>{copy.certNoLabel}</span>
              <span dir="ltr" style={{ ...box("clamp(9px,1.6cqw,14px)"), unicodeBidi: "isolate" }}>{certNo}</span>
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element -- letterhead, sized in container units */}
            <img src={`${assetBase}${logoFor(locale)}`} alt={siteName(locale)} style={{ height: "10cqw", width: "auto" }} />
            <span style={{ display: "grid", gap: 4, justifyItems: "center" }}>
              <span style={label}>{countLabel}</span>
              <span style={box("clamp(9px,1.7cqw,15px)")}>{count}</span>
            </span>
          </div>

          <span dir="rtl" style={{ display: "block", marginTop: "2.4cqw", fontFamily: SERIF, fontSize: "clamp(10px,2.4cqw,20px)", color: INK }}>بسم الله الرحمن الرحيم</span>

          <div style={{ display: "grid", justifyItems: "center", gap: "0.8cqw", paddingTop: "1.8cqw" }}>
            {showArabicTitle ? (
              <span style={{ fontFamily: HEADING, fontWeight: 700, fontSize: "clamp(22px,7.2cqw,60px)", lineHeight: 1.2, color: titleColor, whiteSpace: "nowrap" }}>
                {isShare ? copy.certTitleShare : copy.certTitleMeter}
              </span>
            ) : (
              <span style={{ display: "grid", justifyItems: "center", gap: ".3cqw" }}>
                <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: "clamp(9px,1.7cqw,15px)", letterSpacing: ".12em", textTransform: "uppercase", color: T[600] }}>{copy.certWord}</span>
                <span style={{ fontFamily: HEADING, fontWeight: 700, fontSize: "clamp(16px,4.2cqw,34px)", lineHeight: 1.15, color: titleColor }}>
                  {isShare ? copy.shareUnitTitle : copy.meterUnitTitle}
                </span>
              </span>
            )}
            <OrnamentDivider width="30cqw" />
            <p style={{ margin: "1cqw 0 0", fontFamily: SANS, fontSize: "clamp(10px,2.05cqw,18px)", fontWeight: 600, color: INK, whiteSpace: "nowrap" }}>{copy.certifiesThat}</p>
          </div>

          <div style={{ display: "grid", alignContent: "start", gap: "3cqw", paddingTop: "2.6cqw", textAlign: "start" }}>
            <span style={{ display: "block", width: "100%", borderBottom: `1px solid ${RULE}`, minHeight: "3.4cqw", fontFamily: HEADING, fontSize: "clamp(12px,3.4cqw,28px)", fontWeight: 700, lineHeight: 1.3, color: T[600], textAlign: "center", overflowWrap: "anywhere" }}>
              {donorName}
            </span>

            <div style={{ ...line, display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "2cqw" }}>
              <span style={{ whiteSpace: "nowrap" }}>
                {endowedLine} (<b>{count}</b>)
              </span>
              {hideTotal ? null : <span style={{ display: "flex", alignItems: "baseline", gap: 4, flex: 1 }}>
                <span style={{ whiteSpace: "nowrap" }}>{copy.valueLabel}</span>
                <b dir="ltr" style={{ unicodeBidi: "isolate", flex: 1, borderBottom: `1px solid ${RULE}`, textAlign: "center" }}>{total}</b>
              </span>}
            </div>

            {onBehalf.trim() ? <div style={{ ...line, display: "flex", alignItems: "baseline", gap: 6 }}>
              <span style={{ whiteSpace: "nowrap" }}>{copy.onBehalfLabel}</span>
              <span style={{ flex: 1, borderBottom: `1px solid ${RULE}`, textAlign: "center", fontWeight: 700 }}>{onBehalf}</span>
            </div> : null}

            {giftFrom?.trim() ? <div style={{ ...line, display: "flex", alignItems: "baseline", gap: 6, fontSize: "clamp(8px,1.5cqw,13px)", color: SITE_COLORS.muted }}>
              <span style={{ whiteSpace: "nowrap" }}>{giftFromLabel(locale)}:</span>
              <span style={{ flex: 1, textAlign: "center", fontWeight: 600 }}>{giftFrom}</span>
            </div> : null}

            {/* The waqf's legal wording  reviewed content, never paraphrased. */}
            <p style={{ margin: "1cqw 0 0", fontFamily: SERIF, fontSize: "clamp(8px,1.72cqw,15px)", fontWeight: 400, lineHeight: 2.2, color: S[800], textAlign: "center" }}>{copy.legalText}</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto minmax(0,1fr)", alignItems: "end", gap: "2cqw" }}>
            <div style={{ display: "grid", gap: "1.4cqw", justifyItems: "center" }}>
              <span style={foot}>{certDate}</span>
              <span style={{ width: "80%", borderBottom: `1px solid ${RULE}` }} />
              <span style={{ ...foot, fontWeight: 500, color: SITE_COLORS.muted }}>{copy.dateLabel}</span>
            </div>
            <CertificateSeal size="15cqw" label={sealLabel(dir)} fontFamily={HEADING} />
            <div style={{ position: "relative", display: "grid", gap: "1.4cqw", justifyItems: "center" }}>
              <span style={{ ...foot, fontWeight: 500, color: SITE_COLORS.muted }}>{copy.directorLabel}</span>
              <span style={{ width: "80%", borderBottom: `1px solid ${RULE}` }} />
            </div>
          </div>
        </div>
      </div>

      {faceOnly ? null : (
        <div
          className="waqf-back"
          dir={dir}
          style={{ position: "relative", width: "100%", gridColumn: 2, aspectRatio: "845/1178", containerType: "inline-size", boxSizing: "border-box", display: "grid", alignContent: "center", justifyItems: "center", gap: details ? "2cqw" : "5.4cqw", padding: "5% 7%", textAlign: "center", color: INK }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- the foundation's full logotype */}
          <img src={`${assetBase}${logoFor(locale)}`} alt={`${siteName(locale)} — ${SITE_CONFIG.contact.legalName}`} style={{ display: "block", width: "56cqw", maxWidth: 400, height: "auto", marginBottom: "1cqw" }} />
          <OrnamentDivider width="60cqw" />
          <p style={{ margin: 0, width: "92%", fontFamily: SANS, fontSize: "clamp(10px,2.9cqw,20px)", fontWeight: 500, lineHeight: 2.05, color: INK }}>{copy.aboutText}</p>
          {details && <p style={{ margin: 0, width: "92%", fontFamily: SANS, fontSize: "clamp(10px,2.3cqw,14px)", lineHeight: 1.7, color: SITE_COLORS.muted, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{details}</p>}
          <OrnamentDivider width="60cqw" />
        </div>
      )}
    </div>
  );
}
