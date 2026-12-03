import type { CSSProperties } from "react";
import { SITE_COLORS, SITE_CONFIG, siteName } from "@/lib/site-config";

/**
 * The identity ornaments the documents draw, from the design's
 * `components/Motifs.tsx`: the "giving rings" around the Dome, the eight-point
 * khatam star and the ornament divider. Plain SVG with no hooks, so the same
 * markup renders on the site, in the print pages and in the server PDF.
 */

/** Dash patterns are fixed so server and client markup always match. */
const DASHES = ["70 18 40 22", "120 26 60 30", "54 20 90 34", "160 30 44 24", "88 22 130 36", "200 40 70 28", "140 34 220 46", "260 44 90 30"];

export function GivingRings({
  style,
  rings = 7,
  palette = SITE_COLORS.waves,
  opacity = 1,
}: {
  style?: CSSProperties;
  rings?: number;
  palette?: readonly string[];
  opacity?: number;
}) {
  const C = 200;
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" style={{ display: "block", height: "auto", opacity, pointerEvents: "none", ...style }}>
      <g fill="none" strokeLinecap="round">
        {Array.from({ length: rings }, (_, i) => {
          const r = 34 + i * (160 / Math.max(1, rings - 1));
          const w = 7 + (i % 3) * 3;
          return (
            <g key={i}>
              <circle cx={C} cy={C} r={r} stroke={palette[i % palette.length]} strokeWidth={w} strokeDasharray={DASHES[i % DASHES.length]} transform={`rotate(${i * 47} ${C} ${C})`} />
              {i % 2 === 1 && <circle cx={C} cy={C} r={r + w} stroke={palette[(i + 3) % palette.length]} strokeWidth="1" opacity=".5" />}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/** A single eight-point star (two squares and a ring). */
export function Khatam({ size, color = SITE_COLORS.accent, style }: { size: string | number; color?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="-12 -12 24 24" width={size} height={size} aria-hidden="true" style={{ display: "block", flex: "0 0 auto", ...style }}>
      <g fill="none" stroke={color} strokeWidth="1.3">
        <rect x="-8" y="-8" width="16" height="16" />
        <rect x="-8" y="-8" width="16" height="16" transform="rotate(45)" />
        <circle r="3" />
      </g>
    </svg>
  );
}

/** A khatam between two rules, under a heading. */
export function OrnamentDivider({ width, color = SITE_COLORS.accent, style }: { width: string; color?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 200 20" aria-hidden="true" style={{ display: "block", width, height: "auto", ...style }}>
      <path d="M0 10h78M122 10h78" stroke={color} strokeWidth="1.2" />
      <g transform="translate(100 10)" fill="none" stroke={color} strokeWidth="1.4">
        <rect x="-7" y="-7" width="14" height="14" />
        <rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" />
      </g>
      <circle cx="84" cy="10" r="2" fill={color} />
      <circle cx="116" cy="10" r="2" fill={color} />
    </svg>
  );
}

/**
 * The double frame of the design's certificate: a heavy outer rule, a fine
 * inner rule and a khatam medallion on each corner. `unit` is the length the
 * frame scales with (`cqw` of the sheet).
 */
export function CertificateFrame({ ground, unit = "cqw", scale = 1 }: { ground: string; unit?: string; scale?: number }) {
  const u = (n: number) => `${(n * scale).toFixed(3)}${unit}`;
  const corners: CSSProperties[] = [
    { top: u(1.55), insetInlineStart: u(1.55) },
    { top: u(1.55), insetInlineEnd: u(1.55) },
    { bottom: u(1.55), insetInlineStart: u(1.55) },
    { bottom: u(1.55), insetInlineEnd: u(1.55) },
  ];
  return (
    <>
      <div aria-hidden="true" style={{ position: "absolute", inset: u(2.2), borderRadius: u(1.4), border: `${u(0.35)} solid ${SITE_COLORS.action}`, pointerEvents: "none" }} />
      <div aria-hidden="true" style={{ position: "absolute", inset: u(3), borderRadius: u(1), border: `${u(0.12)} solid ${SITE_COLORS.ramps.teal[400]}`, pointerEvents: "none" }} />
      {corners.map((pos, i) => (
        <span key={i} aria-hidden="true" style={{ position: "absolute", ...pos, display: "grid", placeItems: "center", width: u(2.2), height: u(2.2), borderRadius: "50%", background: ground }}>
          <Khatam size={u(2)} />
        </span>
      ))}
    </>
  );
}

/** The round seal at the foot of a certificate: ring, dashed ring, khatam and the short name. */
export function CertificateSeal({ size, label, fontFamily }: { size: string; label: string; fontFamily: string }) {
  return (
    <span aria-hidden="true" style={{ position: "relative", display: "grid", placeItems: "center", width: size, height: size, borderRadius: "50%", border: `calc(${size} * .028) solid ${SITE_COLORS.accentDark}`, color: SITE_COLORS.actionDark, boxSizing: "border-box" }}>
      <span style={{ position: "absolute", inset: `calc(${size} * .066)`, borderRadius: "50%", border: `1px dashed ${SITE_COLORS.accent}` }} />
      <Khatam size={`calc(${size} * .49)`} />
      <span style={{ position: "absolute", bottom: `calc(${size} * .13)`, fontFamily, fontWeight: 700, fontSize: `calc(${size} * .105)`, lineHeight: 1, whiteSpace: "nowrap" }}>{label}</span>
    </span>
  );
}

/** The short name on the seal: the Arabic name's last word in an RTL edition ("البراق"), the Latin short name otherwise. */
export function sealLabel(dir: "rtl" | "ltr"): string {
  return dir === "rtl" ? siteName("ar").split(" ").pop() ?? siteName("ar") : SITE_CONFIG.shortName.toUpperCase();
}
