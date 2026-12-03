"use client";

import Link from "next/link";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { SITE_COLORS as C } from "@/lib/site-config";
import { IconArrow } from "../Icons";
import type { MapSpot } from "./landmarks";

const T = C.ramps.teal;
/* Illustration paint for the plan (not brand colours): courtyard stone, olive trees, the Qibli dome's lead. */
const STONE_EDGE = "#d6c7a8";
const TERRACE = "#0a3a4f";
const LEAD = "#8aa1a8";

/**
 * Simplified interactive plan of Al-Aqsa Mosque (approximate, not to scale),
 * from the design's `components/AqsaMap.tsx`. The hotspots are positioned in
 * code; their titles, texts and links are resolved on the server from the
 * `quds-landmarks` posts. A landmark without a post still shows its label but
 * links nowhere.
 */
export default function AqsaMap({ spots, initial }: { spots: MapSpot[]; initial?: string }) {
  const t = useTranslations("BrandQuds.map");
  const [activeId, setActiveId] = useState(spots.find((x) => x.id === initial)?.id ?? spots[0]?.id);
  const active = spots.find((s) => s.id === activeId) ?? spots[0];
  if (!active) return null;

  return (
    <div className="grid overflow-hidden rounded-3xl bg-night text-white lg:grid-cols-[1.1fr_1fr]">
      <div className="relative p-6 md:p-10">
        <div className="pattern-khatam absolute inset-0 opacity-[.06]" />
        <svg viewBox="0 0 620 700" className="relative mx-auto block w-full max-w-[520px]" role="group" aria-label={t("label")}>
          {/* The walls */}
          <path d="M150 50 L470 40 L505 650 L165 668 Z" fill={T[800]} stroke={T[300]} strokeWidth="3" strokeLinejoin="round" />
          <path d="M150 50 L470 40 L505 650 L165 668 Z" fill="none" stroke={T[300]} strokeOpacity=".25" strokeWidth="14" strokeDasharray="4 10" />
          {/* Olive trees */}
          {[
            [210, 110], [250, 90], [390, 120], [420, 180], [200, 420], [230, 470], [410, 430], [440, 470], [380, 500], [250, 520],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="9" fill={C.success} opacity=".7" />
          ))}
          {/* The Dome of the Rock terrace */}
          <rect x="222" y="226" width="150" height="138" rx="6" fill={TERRACE} stroke={STONE_EDGE} strokeOpacity=".6" />
          <polygon points="292,252 318,262 328,288 318,314 292,324 266,314 256,288 266,262" fill={C.tile} stroke={T[300]} strokeWidth="2" />
          <circle cx="292" cy="288" r="14" fill={C.tile} />
          {/* Al-Qibli Mosque */}
          <rect x="290" y="560" width="80" height="80" rx="4" fill={TERRACE} stroke={STONE_EDGE} strokeOpacity=".6" />
          <circle cx="330" cy="578" r="10" fill={LEAD} />
          {/* Al-Marwani */}
          <rect x="410" y="560" width="80" height="60" rx="4" fill={TERRACE} stroke={STONE_EDGE} strokeOpacity=".4" strokeDasharray="5 4" />
          {/* North */}
          <g transform="translate(560 80)" fill={T[300]}>
            <path d="M0 -26 L8 0 L0 -6 L-8 0 Z" />
            <text y="20" textAnchor="middle" fontSize="16" className="font-kufi">
              {t("north")}
            </text>
          </g>

          {spots.map((s) => {
            const on = s.id === active.id;
            return (
              <g key={s.id} transform={`translate(${s.x} ${s.y})`}>
                {on && <circle r="26" fill={T[300]} opacity=".18" className="animate-ping" style={{ transformOrigin: "center", transformBox: "fill-box" }} />}
                <circle
                  r={on ? 15 : 12}
                  fill={on ? T[300] : T[900]}
                  stroke={T[300]}
                  strokeWidth="3"
                  tabIndex={0}
                  role="button"
                  aria-label={s.title}
                  aria-pressed={on}
                  className="cursor-pointer outline-none transition-all focus-visible:stroke-white"
                  onClick={() => setActiveId(s.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(s.id);
                    }
                  }}
                />
                <circle r="4" fill={on ? T[900] : T[300]} pointerEvents="none" />
              </g>
            );
          })}
        </svg>
        <p className="relative mt-3 text-center text-xs text-teal-100/60">{t("note")}</p>
      </div>

      <div className="flex flex-col justify-center border-t border-white/10 bg-night-2 p-8 md:p-12 lg:border-s lg:border-t-0">
        <p className="text-sm font-bold text-accent-300">{t("kicker")}</p>
        <h3 key={active.id} className="rise mt-2 font-kufi text-3xl font-bold md:text-4xl">
          {active.title}
        </h3>
        {active.text && (
          <p key={`${active.id}-t`} className="rise-2 mt-4 text-lg leading-9 text-teal-100/90">
            {active.text}
          </p>
        )}
        {(active.project || active.href) && (
          <div className="rise-3 mt-6 flex flex-wrap gap-3">
            {active.project && (
              <Link href={active.project.href} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-accent-500 px-6 py-2 font-bold text-white hover:bg-accent-600">
                {active.project.title} <IconArrow size={18} />
              </Link>
            )}
            {active.href && (
              <Link href={active.href} className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/20 px-6 font-semibold hover:border-accent-300 hover:text-accent-300">
                {t("page")}
              </Link>
            )}
          </div>
        )}
        <div className="mt-8 flex flex-wrap gap-2">
          {spots.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              aria-pressed={s.id === active.id}
              className={`h-10 rounded-full px-4 text-sm font-semibold transition ${
                s.id === active.id ? "bg-white text-teal-900" : "border border-white/15 text-teal-100 hover:border-accent-300"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
