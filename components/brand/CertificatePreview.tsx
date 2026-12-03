"use client";

import { useEffect, useState } from "react";
import { SITE_COLORS as C } from "@/lib/site-config";
import { localeDirection } from "@/lib/locales";
import { BurakLogo, GivingRings, Khatam, OrnamentDivider } from "./Motifs";
import { KindIcon } from "./Icons";

export type CertificatePreviewProps = {
  locale: string;
  variant: "teacher" | "lamp";
  heading: string;
  occasion?: string;
  toLabel: string;
  name: string;
  body: string;
  msg?: string;
  dua?: string;
  refLabel: string;
  dateLabel: string;
  sign: string;
  verifyLabel: string;
};

const T = C.ramps.teal;
const PALETTE: Record<CertificatePreviewProps["variant"], { ring: string[]; accent: string }> = {
  teacher: { ring: [C.action, C.tile, C.tile, C.waves[4], C.waves[3], C.waves[4], C.waves[5]], accent: C.navy },
  lamp: { ring: [C.tile, C.waves[3], C.waves[4], T[100], C.tile, C.waves[4], T[100]], accent: C.action },
};

/**
 * Live preview of the certificate the donor will receive, from the design's
 * `components/Certificate.tsx` (A4 landscape, sized with container units). The
 * real certificate is issued after payment by the certificate system; this is
 * a preview, so it carries a placeholder number and no QR code.
 */
export default function CertificatePreview(p: CertificatePreviewProps) {
  const pal = PALETTE[p.variant];
  const dark = p.variant === "lamp";
  const rtl = localeDirection(p.locale) === "rtl";
  /* The date renders after mount so server and browser HTML match. */
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  const greg = now ? new Intl.DateTimeFormat(p.locale, { day: "numeric", month: "long", year: "numeric" }).format(now) : " ";
  const hijri = now ? new Intl.DateTimeFormat(`${p.locale}-u-ca-islamic-umalqura`, { day: "numeric", month: "long", year: "numeric" }).format(now) : " ";
  const fg = dark ? "text-white" : "text-teal-900";
  const sub = dark ? "text-teal-200" : "text-ink/75";
  const paper = dark ? "bg-night" : "bg-stone-50";

  return (
    <div className="cert-page w-full" style={{ containerType: "inline-size" }}>
      <div className={`relative aspect-[297/210] w-full overflow-hidden ${paper} shadow-[0_30px_80px_-40px_rgba(0,61,85,.6)] print:shadow-none`}>
        <GivingRings className="pointer-events-none absolute -bottom-[38%] -end-[18%] w-[62%]" palette={pal.ring} opacity={dark ? 0.35 : 0.28} />
        <GivingRings className="pointer-events-none absolute -start-[14%] -top-[30%] w-[36%]" palette={pal.ring} opacity={dark ? 0.2 : 0.14} rings={5} />
        <div className="pattern-khatam-teal absolute inset-0 opacity-30" />
        <div className="absolute inset-[2.2cqw] rounded-[1.4cqw] border-[0.35cqw]" style={{ borderColor: pal.accent }} />
        <div className="absolute inset-[3cqw] rounded-[1cqw] border-[0.12cqw] border-accent-500/70" />
        {["start-[1.55cqw] top-[1.55cqw]", "end-[1.55cqw] top-[1.55cqw]", "start-[1.55cqw] bottom-[1.55cqw]", "end-[1.55cqw] bottom-[1.55cqw]"].map((c) => (
          <span key={c} className={`absolute ${c} grid h-[2.2cqw] w-[2.2cqw] place-items-center rounded-full ${paper}`}>
            <Khatam className="h-[2cqw] w-[2cqw]" color={C.tile} />
          </span>
        ))}

        {p.variant === "lamp" && (
          <div className="pointer-events-none absolute inset-x-[12cqw] top-[3.2cqw] flex justify-between" aria-hidden="true">
            {[4, 7, 3, 9, 5, 8, 4, 6, 3].map((h, i) => (
              <span key={i} className="flex flex-col items-center">
                <span className="w-px bg-brass/70" style={{ height: `${h}cqw` }} />
                <span className="h-[2.4cqw] w-[1.6cqw] rounded-b-full rounded-t-[0.4cqw] border border-brass bg-flame shadow-[0_0_1.6cqw_rgba(235,205,122,.9)]" />
              </span>
            ))}
          </div>
        )}

        <div className={`relative flex h-full flex-col items-center px-[9cqw] text-center ${p.variant === "lamp" ? "pt-[10cqw]" : "pt-[5.2cqw]"} pb-[4.6cqw]`}>
          <BurakLogo locale={p.locale} light={dark} className="h-[7cqw]" />
          {p.occasion && (
            <p className="mt-[1.2cqw] font-semibold text-accent-600" style={{ fontSize: "1.45cqw" }}>
              {p.occasion}
            </p>
          )}
          <h2 className={`mt-[0.8cqw] font-kufi font-bold ${fg}`} style={{ fontSize: "3.6cqw", lineHeight: 1.2 }}>
            {p.heading}
          </h2>
          <OrnamentDivider className="my-[1cqw] h-[1.4cqw] w-[20cqw]" />
          <p className={sub} style={{ fontSize: "1.45cqw" }}>
            {p.toLabel}
          </p>
          <p className="font-kufi font-bold text-accent-600" style={{ fontSize: "4.2cqw", lineHeight: 1.25 }} dir="auto">
            {p.name || "—"}
          </p>
          <p className={`mt-[1cqw] max-w-[70cqw] ${sub}`} style={{ fontSize: "1.55cqw", lineHeight: 1.75 }}>
            {p.body}
          </p>
          {p.msg && (
            <p className={`mt-[0.8cqw] max-w-[60cqw] italic ${sub}`} style={{ fontSize: "1.4cqw" }} dir="auto">
              “{p.msg}”
            </p>
          )}
          {p.dua && (
            <p className="mt-[0.6cqw] font-naskh text-accent-600" style={{ fontSize: "1.6cqw" }}>
              {p.dua}
            </p>
          )}

          <div className="mt-auto grid w-full grid-cols-3 items-end" style={{ fontSize: "1.15cqw" }}>
            <div className={`text-start ${sub}`}>
              <p>
                {p.dateLabel}: <b className={fg}>{greg}</b>
              </p>
              <p className="opacity-80">{hijri}</p>
              <p className="mt-[0.3cqw]">
                {p.refLabel}:{" "}
                <b className={`font-mono ${fg}`} dir="ltr">
                  BRK-PREVIEW
                </b>
              </p>
            </div>
            <div className="flex justify-center">
              <span className="relative grid h-[9cqw] w-[9cqw] place-items-center rounded-full border-[0.25cqw] border-accent-500 text-accent-600">
                <span className="absolute inset-[0.6cqw] rounded-full border border-dashed border-accent-500/70" />
                <Khatam className="h-[4.4cqw] w-[4.4cqw]" color={C.tile} />
                <span className="absolute bottom-[1.2cqw] font-kufi font-bold" style={{ fontSize: "0.95cqw" }}>
                  {rtl ? "البراق" : "BURAK"}
                </span>
              </span>
            </div>
            <div className={`flex items-end justify-end text-end ${sub}`}>
              <div>
                <span className="mb-[0.4cqw] block h-px w-[16cqw] bg-current opacity-40" />
                <p className={`font-bold ${fg}`}>{p.sign}</p>
                <p className="flex items-center justify-end gap-[0.5cqw] opacity-80">
                  <KindIcon kind={p.variant === "lamp" ? "aqsa" : "education"} size={14} className="h-[1.4cqw] w-[1.4cqw]" />
                  {p.verifyLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
