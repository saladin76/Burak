import { SITE_CONFIG } from "@/lib/site-config";
import type { CSSProperties } from "react";
import { CERTIFICATE_GROUND } from "./sheet-style";
import type { ThanksCertificateProps } from "./ThanksCertificate";

/**
 * The thank-you certificate, portrait  `شهادة الشكر - احتياطي بالطول.dc.html`.
 *
 * The alternate layout: the landscape sheet is the one issued to donors and
 * emailed; this one is offered inside the dashboard only, for an admin who
 * wants a tall frame. Same props, same wording, laid out for A4 portrait.
 */

const GOLD = "#C99A2E";
const SERIF = "var(--font-amiri), Amiri, serif";
const SANS = "var(--font-cairo), Cairo, system-ui, sans-serif";

const GROUND = CERTIFICATE_GROUND;

const corner = (v: "top" | "bottom", h: "start" | "end"): CSSProperties => ({
  position: "absolute",
  [v]: "2.4%",
  [h === "start" ? "insetInlineStart" : "insetInlineEnd"]: "2.4%",
  width: 92,
  height: 92,
  [v === "top" ? "borderTop" : "borderBottom"]: `6px solid ${GOLD}`,
  [h === "start" ? "borderInlineStart" : "borderInlineEnd"]: `6px solid ${GOLD}`,
});

export default function ThanksCertificatePortrait({ donorName, copy, verse, duaVerse, dir, assetBase = "", issuedDate, serial }: ThanksCertificateProps) {
  const asset = (file: string) => `${assetBase}/minbar/assets/${file}`;

  return (
    <div
      className="cert-sheet cert-sheet-portrait"
      dir={dir}
      style={{ position: "relative", width: "100%", maxWidth: 760, margin: "0 auto", aspectRatio: "1/1.414", containerType: "inline-size", background: "#FFFEFB", boxShadow: "0 26px 70px rgba(0, 42, 59,.18)", overflow: "hidden", fontFamily: SANS, lineHeight: 1.5, colorScheme: "light", color: "#002A3B" }}
    >
      <div aria-hidden="true" style={GROUND} />
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative sheet artwork */}
      <img src={asset("aqsa-dome-line.png")} alt="" aria-hidden="true" style={{ position: "absolute", insetInline: "12%", bottom: "7%", width: "76%", height: "auto", opacity: 0.09, pointerEvents: "none" }} />

      <div aria-hidden="true" style={{ position: "absolute", inset: "2.4%", border: `2.5px solid ${GOLD}` }} />
      <div aria-hidden="true" style={{ position: "absolute", inset: "3.4%", border: "1px solid rgba(201, 154, 46,.55)" }} />
      <div aria-hidden="true" style={{ position: "absolute", inset: "4.4%", border: "1px dashed rgba(201, 154, 46,.5)" }} />
      <div aria-hidden="true" style={corner("top", "start")} />
      <div aria-hidden="true" style={corner("top", "end")} />
      <div aria-hidden="true" style={corner("bottom", "start")} />
      <div aria-hidden="true" style={corner("bottom", "end")} />

      <div style={{ position: "relative", height: "100%", padding: "8.5% 10% 7%", display: "grid", gridTemplateRows: "auto auto 1fr auto", textAlign: "center", boxSizing: "border-box" }}>
        <div style={{ display: "grid", justifyItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- letterhead */}
          <img src={`${assetBase}${SITE_CONFIG.logo.ar}`} alt={copy.orgName} style={{ width: "30%", maxWidth: 190, height: "auto" }} />
          <span dir="rtl" style={{ fontFamily: SERIF, fontSize: "clamp(11px,2cqw,15px)", color: "#002A3B" }}>بسم الله الرحمن الرحيم</span>
          <p dir="rtl" style={{ margin: 0, width: "100%", fontFamily: SERIF, fontSize: "clamp(10px,2cqw,16px)", fontWeight: 700, lineHeight: 1.9, color: "#006A8C", whiteSpace: "nowrap" }}>{verse.arabic}</p>
          {verse.translation ? <p style={{ margin: 0, width: "94%", fontSize: "clamp(9px,1.4cqw,12px)", lineHeight: 1.7, color: "#006A8C", opacity: 0.85 }}>{verse.translation}</p> : null}
        </div>

        <div style={{ display: "grid", justifyItems: "center", gap: 16, paddingTop: "4%" }}>
          <h1 style={{ margin: 0, fontFamily: SERIF, fontSize: "clamp(38px,9.6cqw,78px)", fontWeight: 700, letterSpacing: ".04em", color: "#007DA5", lineHeight: 1.7, whiteSpace: "nowrap" }}>{copy.title}</h1>
        </div>

        <div style={{ display: "grid", alignContent: "center", justifyItems: "center", gap: "3.4%" }}>
          <div style={{ display: "grid", justifyItems: "center", gap: 10, width: "84%" }}>
            <span style={{ fontSize: "clamp(10px,1.9cqw,14px)", fontWeight: 700, color: "#48626D", whiteSpace: "nowrap" }}>{copy.nameLabel}</span>
            <span style={{ display: "grid", placeItems: "center", width: "100%", minHeight: 46, padding: "4px 6px", fontSize: "clamp(14px,3.4cqw,27px)", fontWeight: 800, color: "#002A3B", overflowWrap: "anywhere" }}>{donorName}</span>
          </div>

          <p style={{ margin: 0, width: "94%", fontSize: "clamp(10px,2cqw,15px)", lineHeight: 2.1, color: "#003D55" }}>{copy.body}</p>

          <p dir="rtl" style={{ margin: "1.8% 0 0", width: "100%", fontFamily: SERIF, fontSize: "clamp(11px,2.4cqw,20px)", fontWeight: 700, lineHeight: 1.9, color: "#006A8C", whiteSpace: "nowrap" }}>{duaVerse.arabic}</p>
          {duaVerse.translation ? <p style={{ margin: 0, width: "92%", fontSize: "clamp(9px,1.4cqw,12px)", lineHeight: 1.7, color: "#006A8C", opacity: 0.85 }}>{duaVerse.translation}</p> : null}
          <p style={{ margin: 0, width: "92%", fontSize: "clamp(10px,2.15cqw,17px)", lineHeight: 2, color: "#003D55" }}>{copy.duaText}</p>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16, paddingTop: "3%" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- the foundation's seal */}
          <img src={`${assetBase}${SITE_CONFIG.logo.mark}`} alt="" aria-hidden="true" style={{ width: "clamp(66px,12.5cqw,110px)", height: "auto" }} />
          <div style={{ display: "grid", justifyItems: "end", gap: 6, textAlign: "end" }}>
            <span style={{ fontFamily: SERIF, fontSize: "clamp(13px,2.7cqw,22px)", fontWeight: 700, color: "#AC7F22", whiteSpace: "nowrap" }}>{copy.motto}</span>
            <span style={{ fontSize: "clamp(9px,1.6cqw,13px)", fontWeight: 700, color: "#003D55", whiteSpace: "nowrap" }}>{copy.orgName}</span>
            {issuedDate && <span style={{ fontSize: "clamp(9px,1.3cqw,11px)", color: "#48626D" }}><bdi>{serial}</bdi> · {issuedDate}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
