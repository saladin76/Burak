import { SITE_COLORS, SITE_FONTS, logoFor } from "@/lib/site-config";
import { CERTIFICATE_GROUND, CERTIFICATE_PAPER } from "./sheet-style";
import { CertificateFrame, CertificateSeal, GivingRings, OrnamentDivider, sealLabel } from "./motifs";
import type { ThanksCertificateProps } from "./ThanksCertificate";

/**
 * The thank-you certificate, portrait: the alternate layout. The landscape
 * sheet is the one issued to donors and emailed; this one is offered inside
 * the dashboard only, for an admin who wants a tall frame. Same props, same
 * wording and the same Burak identity (stone paper, giving rings, double
 * petrol frame, Reem Kufi title, seal), laid out for A4 portrait.
 */

const T = SITE_COLORS.ramps.teal;
const HEADING = SITE_FONTS.stack.heading;
const BODY = SITE_FONTS.stack.body;
const VERSE = SITE_FONTS.stack.verse;
const SUB = SITE_COLORS.ramps.stone[700];

export default function ThanksCertificatePortrait({ donorName, copy, verse, duaVerse, dir, assetBase = "", issuedDate, serial }: ThanksCertificateProps) {
  const logo = `${assetBase}${logoFor(dir === "rtl" ? "ar" : "en")}`;

  return (
    <div
      className="cert-sheet cert-sheet-portrait"
      dir={dir}
      style={{ position: "relative", width: "100%", maxWidth: 760, margin: "0 auto", aspectRatio: "1/1.414", containerType: "inline-size", background: CERTIFICATE_PAPER, boxShadow: "0 30px 80px -40px rgba(0, 61, 85, .6)", overflow: "hidden", fontFamily: BODY, lineHeight: 1.5, colorScheme: "light", color: SITE_COLORS.ink }}
    >
      <div aria-hidden="true" style={CERTIFICATE_GROUND} />
      <GivingRings opacity={0.28} style={{ position: "absolute", bottom: "-24%", insetInlineEnd: "-30%", width: "96%" }} />
      <GivingRings opacity={0.14} rings={5} style={{ position: "absolute", top: "-16%", insetInlineStart: "-22%", width: "56%" }} />
      {/* The landscape frame measured on a sheet 1.414× wider. */}
      <CertificateFrame ground={CERTIFICATE_PAPER} scale={1.414} />

      <div style={{ position: "relative", height: "100%", padding: "10% 11% 8%", display: "grid", gridTemplateColumns: "minmax(0,1fr)", gridTemplateRows: "auto auto 1fr auto", textAlign: "center", boxSizing: "border-box" }}>
        <div style={{ display: "grid", justifyItems: "center", gap: "1cqw" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- letterhead */}
          <img src={logo} alt={copy.orgName} style={{ height: "10cqw", width: "auto" }} />
          <span dir="rtl" style={{ marginTop: "1cqw", fontFamily: VERSE, fontSize: "clamp(11px,2cqw,15px)", color: T[900] }}>بسم الله الرحمن الرحيم</span>
          <p dir="rtl" style={{ margin: 0, width: "100%", fontFamily: VERSE, fontSize: "clamp(10px,2cqw,16px)", fontWeight: 700, lineHeight: 1.9, color: T[600], whiteSpace: "nowrap" }}>{verse.arabic}</p>
          {verse.translation ? <p style={{ margin: 0, width: "94%", fontSize: "clamp(9px,1.4cqw,12px)", lineHeight: 1.7, color: SUB }}>{verse.translation}</p> : null}
        </div>

        <div style={{ display: "grid", justifyItems: "center", paddingTop: "4%" }}>
          <h1 style={{ margin: 0, fontFamily: HEADING, fontSize: "clamp(28px,6.4cqw,52px)", fontWeight: 700, color: T[900], lineHeight: 1.25, textWrap: "balance" }}>{copy.title}</h1>
          <OrnamentDivider width="30cqw" style={{ margin: "1.6cqw 0 0" }} />
        </div>

        <div style={{ display: "grid", alignContent: "center", justifyItems: "center", gap: "3.4%" }}>
          <div style={{ display: "grid", justifyItems: "center", gap: "0.6cqw", width: "84%" }}>
            <span style={{ fontSize: "clamp(10px,1.9cqw,14px)", color: SUB, whiteSpace: "nowrap" }}>{copy.nameLabel}</span>
            <span style={{ display: "grid", placeItems: "center", width: "100%", minHeight: 46, padding: "4px 6px", fontFamily: HEADING, fontSize: "clamp(16px,4.6cqw,34px)", fontWeight: 700, lineHeight: 1.25, color: T[600], overflowWrap: "anywhere" }}>{donorName}</span>
          </div>

          <p style={{ margin: 0, width: "94%", fontSize: "clamp(10px,2cqw,15px)", lineHeight: 2, color: SUB }}>{copy.body}</p>

          <p dir="rtl" style={{ margin: "1.8% 0 0", width: "100%", fontFamily: VERSE, fontSize: "clamp(11px,2.4cqw,20px)", fontWeight: 700, lineHeight: 1.9, color: T[600], whiteSpace: "nowrap" }}>{duaVerse.arabic}</p>
          {duaVerse.translation ? <p style={{ margin: 0, width: "92%", fontSize: "clamp(9px,1.4cqw,12px)", lineHeight: 1.7, color: SUB }}>{duaVerse.translation}</p> : null}
          <p style={{ margin: 0, width: "92%", fontSize: "clamp(10px,2.15cqw,17px)", lineHeight: 2, color: T[900] }}>{copy.duaText}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto minmax(0,1fr)", alignItems: "end", gap: "3cqw", paddingTop: "3%", fontSize: "clamp(9px,1.6cqw,13px)", color: SUB }}>
          <div style={{ display: "grid", gap: "0.3cqw", justifyItems: "start", textAlign: "start" }}>
            {issuedDate ? <b style={{ color: T[900] }}>{issuedDate}</b> : null}
            {issuedDate && serial ? <b dir="ltr" style={{ unicodeBidi: "isolate", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", color: T[900] }}>{serial}</b> : null}
          </div>
          <CertificateSeal size="14cqw" label={sealLabel(dir)} fontFamily={HEADING} />
          <div style={{ display: "grid", gap: "0.4cqw", justifyItems: "end", textAlign: "end" }}>
            <span aria-hidden="true" style={{ display: "block", width: "22cqw", height: 1, background: SITE_COLORS.ramps.stone[300] }} />
            <b style={{ color: T[900] }}>{copy.orgName}</b>
            <span style={{ fontFamily: VERSE, fontSize: "clamp(11px,2.2cqw,18px)", fontWeight: 700, color: T[600] }}>{copy.motto}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
