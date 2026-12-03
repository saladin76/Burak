"use client";
import { SITE_COLORS, SITE_FONTS, logoFor, siteName } from "@/lib/site-config";
import { CERTIFICATE_GROUND, CERTIFICATE_PAPER } from "@/components/minbar/certificates/sheet-style";
import { CertificateFrame, CertificateSeal, GivingRings, OrnamentDivider, sealLabel } from "@/components/minbar/certificates/motifs";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

/**
 * Live preview of the waqf certificate, in the same Burak identity as the
 * issued sheet (`components/minbar/certificates/WaqfCertificateSheet.tsx`):
 * stone paper, giving rings, the double petrol frame with khatam corners, the
 * Reem Kufi unit title and the seal, updating as the unit, count and names
 * change.
 *
 * This is a preview only. The real certificate and its number are issued by
 * the server after payment is confirmed: the number box therefore shows a
 * marked placeholder, never a value a donor could quote back, and the note
 * beneath says so. The date is today's; the issued certificate carries the
 * confirmation date.
 */
export default function WaqfCertificatePreview({
  unit,
  count,
  total,
  name,
  onBehalf,
  open = false,
  overlay = false,
}: {
  unit: "share" | "meter";
  count: number;
  total: string;
  name: string;
  onBehalf: string;
  /** Phone only: whether the toggle button has revealed the preview. */
  open?: boolean;
  /** Rendered inside the full-size viewer (no id, no viewer of its own). */
  overlay?: boolean;
}) {
  const locale = useLocale();
  const t = useTranslations("certificates");
  const tWaqf = useTranslations("waqf");
  const isArabic = locale === "ar";

  /* Rendered after mount so the server and the first client paint agree. */
  const [today, setToday] = useState("");
  /* Clarity, 22 Nov: 63 dead taps on the preview — donors tap it to read it. A tap opens it full size. */
  const [zoomed, setZoomed] = useState(false);
  useEffect(() => {
    try {
      setToday(new Intl.DateTimeFormat(`${locale}-u-nu-latn`, { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date()));
    } catch {
      setToday(new Date().toISOString().slice(0, 10));
    }
  }, [locale]);

  const unitLabel = unit === "meter" ? tWaqf("unitMeter") : tWaqf("unitShare");
  const countLabel = unit === "meter" ? t("countMeters") : t("countShares");

  return (
    <div style={{ display: "grid", gap: 10, justifyItems: "center", width: "100%" }}>
      <div
        id={overlay ? undefined : "waqf-cert-preview"}
        data-open={open ? "1" : "0"}
        onClick={overlay ? undefined : () => setZoomed(true)}
        style={{
          cursor: overlay ? "default" : "zoom-in",
          position: "relative",
          aspectRatio: "1 / 1.32",
          width: "100%",
          maxWidth: 420,
          justifySelf: "center",
          containerType: "inline-size",
          overflow: "hidden",
          background: CERTIFICATE_PAPER,
          boxShadow: "0 30px 80px -40px rgba(0, 61, 85, .6)",
          fontFamily: SITE_FONTS.stack.body,
        }}
      >
        <div aria-hidden="true" style={CERTIFICATE_GROUND} />
        <GivingRings opacity={0.26} style={{ position: "absolute", bottom: "-22%", insetInlineEnd: "-34%", width: "100%" }} />
        <CertificateFrame ground={CERTIFICATE_PAPER} scale={1.414} />
        <div style={{ position: "absolute", inset: "7% 9%", padding: "8px 6px 4px", display: "grid", gridTemplateRows: "auto auto auto 1fr auto", textAlign: "center", gap: 8, color: INK }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <span style={{ display: "grid", gap: 3, justifyItems: "center" }}>
              <span style={microLabel}>{countLabel}</span>
              <span style={boxed}>{count}</span>
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element -- letterhead */}
            <img src={logoFor(locale)} alt={siteName(locale)} style={{ height: 40, width: "auto" }} />
            <span style={{ display: "grid", gap: 3, justifyItems: "center" }}>
              <span style={microLabel}>{t("certNoLabel")}</span>
              {/* A marked placeholder  the number is the server's, after payment. */}
              <span style={{ ...boxed, color: SITE_COLORS.action, minWidth: 56, fontSize: 10, letterSpacing: ".18em" }} title={t("waqfPreviewNumberNote")}>
                •••••
              </span>
            </span>
          </div>

          <span dir="rtl" style={{ fontFamily: SITE_FONTS.stack.verse, fontSize: 12.5, color: INK }}>بسم الله الرحمن الرحيم</span>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <b style={{ display: "block", fontFamily: SITE_FONTS.stack.heading, fontSize: isArabic ? 28 : 21, fontWeight: 700, lineHeight: 1.25, color: unit === "meter" ? INK : SITE_COLORS.action }}>{unitLabel}</b>
            <OrnamentDivider width="34%" />
            <p style={{ margin: "4px 0 0", fontSize: 11.5, fontWeight: 600, color: INK }}>{t("certifiesThat")}</p>
          </div>

          <div style={{ display: "grid", alignContent: "start", gap: 9, marginTop: 2 }}>
            <div style={{ fontSize: 10.5, color: INK, fontWeight: 500, lineHeight: 1.7 }}>
              <span style={{ display: "inline-block", minWidth: 70, borderBottom: `1px dotted ${RULE}`, fontFamily: SITE_FONTS.stack.heading, fontSize: 13, fontWeight: 700, color: SITE_COLORS.ramps.teal[600] }}>{name || "……………………"}</span>{" "}
              {unit === "meter" ? t("endowedMeters") : t("endowedShares")} (<b>{count}</b>) {t("valueLabel")} (
              <b dir="ltr" style={{ unicodeBidi: "isolate" }}>
                {total}
              </b>
              )
            </div>
            <div style={{ fontSize: 10.5, color: INK, fontWeight: 500 }}>
              {t("onBehalfLabel")}{" "}
              <span style={{ display: "inline-block", minWidth: 100, borderBottom: `1px dotted ${RULE}` }}>{onBehalf || " "}</span>
            </div>
            {/* The waqf's legal wording  reviewed content, never paraphrased. */}
            <div style={{ fontFamily: SITE_FONTS.stack.verse, fontSize: 9.5, color: SITE_COLORS.muted, lineHeight: 1.75, textAlign: "justify" }}>
              {t("waqfLegalText")}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr 1fr", alignItems: "end", gap: 8, paddingTop: 6 }}>
            <CertificateSeal size="58px" label={sealLabel(isArabic ? "rtl" : "ltr")} fontFamily={SITE_FONTS.stack.heading} />
            <span aria-hidden="true" />
            <div style={{ display: "grid", gap: 3, justifyItems: "center" }}>
              <span style={{ ...microLabel, fontSize: 9, height: 20, display: "flex", alignItems: "end", color: INK }}>{today || " "}</span>
              <span style={{ width: "100%", borderTop: `1px dotted ${RULE}` }} />
              <span style={{ ...microLabel, fontSize: 9 }}>{t("dateLabel")}</span>
            </div>
          </div>
        </div>
      </div>
      <p id="waqf-cert-preview-note" data-open={open ? "1" : "0"} style={{ margin: 0, maxWidth: 420, fontSize: 11.5, lineHeight: 1.7, color: SITE_COLORS.muted, textAlign: "center" }}>
        {t("waqfPreviewNumberNote")}
      </p>
      {zoomed && !overlay ? (
        <div role="dialog" aria-modal="true" aria-label={tWaqf("showCertPreview")} onClick={() => setZoomed(false)} style={{ position: "fixed", inset: 0, zIndex: 3000, background: "rgba(15,22,30,.88)", overflow: "auto", padding: "14px 10px 40px", display: "grid", justifyItems: "center", alignContent: "start", gap: 10 }}>
          <button type="button" onClick={() => setZoomed(false)} aria-label="×" style={{ position: "sticky", top: 0, justifySelf: "end", width: 42, height: 42, borderRadius: 999, border: 0, background: "#fff", fontSize: 24, lineHeight: 1, cursor: "pointer", zIndex: 1 }}>×</button>
          <div onClick={(e) => e.stopPropagation()} style={{ width: 420, zoom: 1.45 }}>
            <WaqfCertificatePreview unit={unit} count={count} total={total} name={name} onBehalf={onBehalf} open overlay />
          </div>
        </div>
      ) : null}
    </div>
  );
}

const INK = SITE_COLORS.ramps.teal[900];
const RULE = SITE_COLORS.ramps.stone[300];

const microLabel: React.CSSProperties = { fontSize: 10, color: SITE_COLORS.muted, fontWeight: 500 };

const boxed: React.CSSProperties = {
  minWidth: 44,
  height: 24,
  padding: "0 6px",
  border: `1px solid ${SITE_COLORS.ramps.teal[300]}`,
  borderRadius: 4,
  background: SITE_COLORS.white,
  display: "grid",
  placeItems: "center",
  fontWeight: 700,
  fontSize: 12.5,
  color: INK,
};
