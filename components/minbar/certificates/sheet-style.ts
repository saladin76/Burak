import type { CSSProperties } from "react";
import { SITE_COLORS } from "@/lib/site-config";

const STONE = SITE_COLORS.ramps.stone;

/** The certificate's paper: pale Jerusalem stone (design `bg-[#f5f9fb]`). */
export const CERTIFICATE_PAPER = STONE[50];

// One opaque, light tile avoids Chromium PDF's compositing of overlapping
// translucent gradients. The preview and every generated document share it.
// It is the design's `pattern-khatam-teal`: a faint khatam per 72px cell.
const tile = `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72"><rect width="72" height="72" fill="${STONE[50]}"/><g fill="none" stroke="${STONE[100]}" stroke-width="1"><rect x="24" y="24" width="24" height="24"/><rect x="24" y="24" width="24" height="24" transform="rotate(45 36 36)"/><circle cx="36" cy="36" r="5"/><path d="M0 0l12 12M72 0L60 12M0 72l12-12M72 72L60 60"/></g></svg>`;
export const CERTIFICATE_GROUND: CSSProperties = {
  position: "absolute", inset: 0, pointerEvents: "none",
  backgroundColor: STONE[50],
  backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(tile)}")`,
  backgroundSize: "72px 72px",
};
