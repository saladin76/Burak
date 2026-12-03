"use client";

import { useState } from "react";
import { SITE_COLORS as C } from "@/lib/site-config";
import { GivingWaves } from "./Motifs";

const W = C.waves;

/**
 * Light YouTube card from the design (`components/VideoCard.tsx`): a thumbnail
 * whose player loads only on click. With no video id it shows `fallbackImage`
 * (no play button), so an unset video never renders an empty player.
 */
export default function VideoCard({
  id,
  title,
  playLabel,
  fallbackImage,
  big = false,
  className = "",
}: {
  id: string;
  title: string;
  playLabel: string;
  fallbackImage?: string;
  big?: boolean;
  className?: string;
}) {
  const [play, setPlay] = useState(false);
  return (
    <figure className={`group overflow-hidden rounded-2xl border border-stone-200 bg-white ${className}`}>
      <div className={`relative overflow-hidden bg-night ${big ? "aspect-video min-h-[240px]" : "aspect-video"}`}>
        {!id ? (
          fallbackImage && (
            // eslint-disable-next-line @next/next/no-img-element -- fixed brand photograph, sized by CSS
            <img src={fallbackImage} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_55%]" />
          )
        ) : play ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlay(true)} aria-label={`${playLabel}: ${title}`} className="absolute inset-0 block h-full w-full">
            <GivingWaves className="absolute bottom-0 left-1/2 h-[85%] -translate-x-1/2" rings={6} opacity={0.35} palette={[W[2], W[3], W[4]]} />
            {/* eslint-disable-next-line @next/next/no-img-element -- YouTube thumbnail */}
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-night/70 via-night/10 to-transparent" />
            <span
              className={`absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent-500 text-white shadow-[0_0_0_10px_rgba(0,125,165,.25)] transition group-hover:scale-110 ${big ? "h-20 w-20" : "h-14 w-14"}`}
            >
              <svg viewBox="0 0 24 24" className={big ? "h-9 w-9" : "h-6 w-6"} fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className={`p-4 font-semibold leading-7 text-teal-900 ${big ? "text-lg" : "text-[15px]"}`} dir="auto">
        {title}
      </figcaption>
    </figure>
  );
}
