import type { ReactNode } from "react";
import Link from "next/link";
import { SITE_COLORS } from "@/lib/site-config";
import { GivingRings, Khatam, QudsSkyline } from "./Motifs";

const C = SITE_COLORS;
const RING_PALETTE = [C.waves[4], C.waves[5], C.waves[3], C.waves[6], C.waves[4], C.waves[5], C.waves[3]];

/**
 * Inner-page hero from the approved design (`components/PageHero.tsx`): a pale
 * turquoise wash with live giving rings, breadcrumbs, a kicker tag, the title on
 * a colour band and the Jerusalem skyline at the foot. With an `image` the photo
 * fills the end side behind a white fade.
 */
export default function PageHero({
  title,
  kicker,
  children,
  crumbs = [],
  image,
  home,
}: {
  title: string;
  kicker?: string;
  children?: ReactNode;
  /** Intermediate breadcrumbs, as full in-app paths. */
  crumbs?: { href: string; label: string }[];
  image?: string | null;
  /** The home crumb: its label and path. */
  home: { href: string; label: string };
}) {
  return (
    <section data-hero className="relative overflow-hidden bg-gradient-to-b from-white via-teal-50 to-teal-200 text-teal-900">
      {image && (
        // eslint-disable-next-line @next/next/no-img-element -- CMS photograph, sized by CSS
        <img src={image} alt="" className="absolute inset-y-0 end-0 h-full w-full object-cover opacity-90 lg:w-[58%]" />
      )}
      {image && <div className="absolute inset-0 bg-gradient-to-l from-transparent via-white/85 to-white rtl:bg-gradient-to-r" />}
      <GivingRings live className="pointer-events-none absolute -start-48 -top-48 w-[620px]" rings={7} opacity={0.3} palette={RING_PALETTE} />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-8 md:pb-24 md:pt-12">
        <nav aria-label="breadcrumb" className="mb-4 text-sm text-teal-700 md:mb-6">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href={home.href} className="hover:text-teal-500">
                {home.label}
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.href} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                <Link href={c.href} className="hover:text-teal-500">
                  {c.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="font-semibold text-teal-600">
                {title}
              </span>
            </li>
          </ol>
        </nav>
        {kicker && (
          <p className="brand-tag mb-5">
            <Khatam className="h-4 w-4" color={C.white} />
            {kicker}
          </p>
        )}
        <h1 className="max-w-4xl font-kufi text-[34px] font-extrabold leading-[1.45] md:text-6xl">
          <span className="brand-label">{title}</span>
        </h1>
        {children && <div className="mt-5 max-w-2xl text-base leading-8 text-teal-700 md:text-lg md:leading-9">{children}</div>}
      </div>
      <QudsSkyline className="absolute inset-x-0 bottom-0 h-[50px] w-full" color={C.ground} />
    </section>
  );
}
