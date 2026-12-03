import { SITE_COLORS, SITE_FONTS, logoFor } from "@/lib/site-config";
import { CERTIFICATE_GROUND, CERTIFICATE_PAPER } from "./sheet-style";
import { CertificateFrame, CertificateSeal, GivingRings, OrnamentDivider, sealLabel } from "./motifs";
import type { ThanksCopy } from "@/lib/certificates/copy-defaults";

/**
 * The thank-you certificate sheet, drawn as the design's `Certificate.tsx`
 * (donation variant): pale stone paper with the khatam pattern, the giving
 * rings, a double petrol frame with khatam corners, the Burak wordmark, a
 * Reem Kufi title and name, and a foot of date · seal · signature.
 *
 * The same component is the live preview on the success page, the standalone
 * print page, and the sheet the server turns into the PDF, so it takes no
 * hooks: every string arrives as a prop, resolved by the caller from the i18n
 * bundle and the dashboard's overrides (`lib/certificates/copy.ts`). It scales
 * from its own width via container query units, so one set of sizes serves
 * the 1060px sheet, a scaled preview and the A4 print.
 *
 * The two verses are always the Arabic text (`quran` namespace,
 * RELIGIOUS_LOCKED). Outside an Arabic edition the meaning follows beneath in
 * the reader's language.
 */

export interface CertificateVerse {
  arabic: string;
  /** Translation of the meaning; null in an Arabic edition. */
  translation: string | null;
}

export interface ThanksCertificateProps {
  /** The name engraved on the plaque. Empty renders a blank line to write on. */
  donorName: string;
  copy: ThanksCopy;
  /** Al-Baqarah 261, at the head of the plaque. */
  verse: CertificateVerse;
  /** Al-Baqarah 110, the closing supplication. */
  duaVerse: CertificateVerse;
  /** `rtl` for Arabic editions, `ltr` otherwise. */
  dir: "rtl" | "ltr";
  /** Origin to prefix asset paths with when the sheet renders outside the site. */
  assetBase?: string;
  issuedDate?: string;
  serial?: string;
}

const T = SITE_COLORS.ramps.teal;
const HEADING = SITE_FONTS.stack.heading;
const BODY = SITE_FONTS.stack.body;
const VERSE = SITE_FONTS.stack.verse;
/** Design `text-ink/75`, flattened so the PDF needs no transparency. */
const SUB = SITE_COLORS.ramps.stone[700];

export default function ThanksCertificate({ donorName, copy, verse, duaVerse, dir, assetBase = "", issuedDate, serial }: ThanksCertificateProps) {
  const logo = `${assetBase}${logoFor(dir === "rtl" ? "ar" : "en")}`;

  return (
    <div
      className="cert-sheet"
      dir={dir}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 1060,
        margin: "0 auto",
        aspectRatio: "1.414/1",
        containerType: "inline-size",
        background: CERTIFICATE_PAPER,
        boxShadow: "0 30px 80px -40px rgba(0, 61, 85, .6)",
        overflow: "hidden",
        fontFamily: BODY, lineHeight: 1.5, colorScheme: "light",
        color: SITE_COLORS.ink,
      }}
    >
      <div aria-hidden="true" style={CERTIFICATE_GROUND} />
      {/* The giving rings: a large arc off the bottom-end corner, a small one off the top-start. */}
      <GivingRings opacity={0.28} style={{ position: "absolute", bottom: "-38%", insetInlineEnd: "-18%", width: "62%" }} />
      <GivingRings opacity={0.14} rings={5} style={{ position: "absolute", top: "-30%", insetInlineStart: "-14%", width: "36%" }} />
      <CertificateFrame ground={CERTIFICATE_PAPER} />

      <div className="cert-body" style={{ position: "relative", height: "100%", padding: "4.4cqw 9cqw 4.4cqw", display: "grid", gridTemplateColumns: "minmax(0,1fr)", gridTemplateRows: "auto auto minmax(0,1fr) auto", textAlign: "center", boxSizing: "border-box" }}>
        <div style={{ display: "grid", justifyItems: "center", gap: "0.3cqw" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- sized as a share of the sheet, not in pixels */}
          <img src={logo} alt={copy.orgName} style={{ height: "5.4cqw", width: "auto" }} />
          <span dir="rtl" style={{ marginTop: "0.5cqw", fontFamily: VERSE, fontSize: "clamp(11px,1.4cqw,19px)", color: T[900] }}>
            بسم الله الرحمن الرحيم
          </span>
          <p dir="rtl" style={{ margin: 0, width: "100%", fontFamily: VERSE, fontSize: "clamp(12px,1.7cqw,24px)", fontWeight: 700, lineHeight: 1.8, color: T[600], whiteSpace: "nowrap" }}>
            {verse.arabic}
          </p>
          {verse.translation ? (
            <p style={{ margin: 0, width: "94%", fontSize: "clamp(9px,1.05cqw,14px)", lineHeight: 1.7, color: SUB }}>{verse.translation}</p>
          ) : null}
        </div>

        <div style={{ display: "grid", justifyItems: "center", paddingTop: "0.6cqw" }}>
          <h1 style={{ margin: 0, fontFamily: HEADING, fontSize: "clamp(28px,3.6cqw,50px)", fontWeight: 700, color: T[900], lineHeight: 1.2, whiteSpace: "nowrap" }}>
            {copy.title}
          </h1>
          <OrnamentDivider width="20cqw" style={{ margin: "0.8cqw 0 0" }} />
        </div>

        <div className="cert-main" style={{ display: "grid", alignContent: "center", justifyItems: "center", gap: "0.7cqw" }}>
          <div style={{ display: "grid", justifyItems: "center", gap: "0.2cqw", width: "100%" }}>
            <span style={{ fontSize: "clamp(11px,1.45cqw,20px)", color: SUB, whiteSpace: "nowrap" }}>{copy.nameLabel}</span>
            {/* The name line keeps its height when empty, so a certificate
                printed before the donor typed a name has a rule to write on. */}
            <span style={{ display: "grid", placeItems: "center", width: "100%", minHeight: 44, padding: "2px 6px", fontFamily: HEADING, fontSize: donorName.length > 45 ? "clamp(14px,2cqw,26px)" : "clamp(18px,3.6cqw,44px)", fontWeight: 700, lineHeight: 1.25, color: T[600], overflowWrap: "anywhere" }}>
              {donorName}
            </span>
          </div>

          <p style={{ margin: 0, width: "94%", maxWidth: "74cqw", fontSize: copy.body.length > 700 ? "clamp(11px,1.05cqw,14px)" : "clamp(11px,1.4cqw,18px)", lineHeight: copy.body.length > 700 ? 1.6 : 1.75, color: SUB, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{copy.body}</p>

          <p dir="rtl" style={{ margin: "0.4cqw 0 0", width: "100%", fontFamily: VERSE, fontSize: "clamp(13px,1.8cqw,26px)", fontWeight: 700, lineHeight: 1.8, color: T[600], whiteSpace: "nowrap" }}>
            {duaVerse.arabic}
          </p>
          {duaVerse.translation ? (
            <p style={{ margin: 0, width: "94%", fontSize: "clamp(9px,1.05cqw,14px)", lineHeight: 1.7, color: SUB }}>{duaVerse.translation}</p>
          ) : null}
          <p style={{ margin: 0, width: "94%", fontSize: "clamp(11px,1.3cqw,18px)", lineHeight: 1.75, color: T[900] }}>{copy.duaText}</p>
        </div>

        {/* The foot: date and number · the seal · the signature. */}
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto minmax(0,1fr)", alignItems: "end", gap: "2cqw", paddingTop: "1cqw", fontSize: "clamp(9px,1.15cqw,15px)", color: SUB }}>
          <div style={{ display: "grid", gap: "0.2cqw", justifyItems: "start", textAlign: "start" }}>
            {issuedDate ? <b style={{ color: T[900] }}>{issuedDate}</b> : null}
            {issuedDate && serial ? <b dir="ltr" style={{ unicodeBidi: "isolate", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", color: T[900] }}>{serial}</b> : null}
          </div>
          <CertificateSeal size="9cqw" label={sealLabel(dir)} fontFamily={HEADING} />
          <div style={{ display: "grid", gap: "0.3cqw", justifyItems: "end", textAlign: "end" }}>
            <span aria-hidden="true" style={{ display: "block", width: "16cqw", height: 1, background: SITE_COLORS.ramps.stone[300] }} />
            <b style={{ color: T[900] }}>{copy.orgName}</b>
            <span style={{ fontFamily: VERSE, fontSize: "clamp(11px,1.4cqw,19px)", fontWeight: 700, color: T[600] }}>{copy.motto}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
