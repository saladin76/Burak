"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { SITE_COLORS, WHATSAPP_URL } from "@/lib/site-config";
import { localeDirection } from "@/lib/locales";
import { miaPath, routeForPathname, type MinbarRoute } from "@/lib/minbar/routes";
import { openConcierge } from "@/lib/ai/concierge/client";
import { Khatam } from "@/components/brand/Motifs";
import { IconHeart, IconWhatsapp } from "@/components/brand/Icons";

/**
 * The phone's one floating element, from the approved design
 * (`../Burak-design/components/MobileDonateBar.tsx`): donate, the giving
 * assistant and WhatsApp, sliding in after the first screen of scrolling. It
 * stays out of the finishing flow (cart, checkout, payment states, documents,
 * account) so it never covers a form.
 *
 * Kept from the previous bottom bar: the `data-mia-scrolling` and
 * `data-mia-finishing` flags on <html>, which the floating assistant reads to
 * step aside while the page scrolls and during checkout.
 */

/** Routes the design keeps the bar off. */
const HIDDEN_ROUTES: ReadonlySet<MinbarRoute> = new Set<MinbarRoute>([
  "cart",
  "checkout",
  "account",
  "donationSuccess",
  "paymentFailed",
  "paymentCancelled",
  "paymentProcessing",
  "paymentPending",
  "receipt",
  "waqfCertificate",
  "thanksCertificate",
]);

/** WhatsApp's own green: a third-party brand colour, not part of the identity. */
const WHATSAPP_GREEN = "#1f9d55";

export default function MobileBottomNav(props: { signedIn?: boolean }) {
  void props; // the layout still passes signedIn; the design bar does not use it
  const locale = useLocale();
  const t = useTranslations("Shell");
  const pathname = usePathname() ?? "";
  const current = routeForPathname(pathname);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* While the page scrolls, the floating assistant steps aside (styles/minbar/minbar.css). */
  useEffect(() => {
    const root = document.documentElement;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      root.dataset.miaScrolling = "1";
      clearTimeout(timer);
      timer = setTimeout(() => {
        delete root.dataset.miaScrolling;
      }, 650);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      delete root.dataset.miaScrolling;
    };
  }, []);

  /* Cart and checkout are a finishing flow: floating buttons step aside there. */
  const finishingRoute = current ?? "";
  const finishing = finishingRoute === "cart" || finishingRoute === "checkout";
  useEffect(() => {
    const root = document.documentElement;
    if (finishing) {
      root.dataset.miaFinishing = "1";
      root.dataset.miaFinishingRoute = finishingRoute;
    } else {
      delete root.dataset.miaFinishing;
      delete root.dataset.miaFinishingRoute;
    }
    return () => {
      delete root.dataset.miaFinishing;
      delete root.dataset.miaFinishingRoute;
    };
  }, [finishing, finishingRoute]);

  if ((current && HIDDEN_ROUTES.has(current)) || /\/profile(\/|$)/.test(pathname)) return null;

  return (
    <div
      dir={localeDirection(locale)}
      className={`bk-mobile-bar no-print fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-stone-50/95 px-3 py-2.5 backdrop-blur transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex gap-2">
        {/* Design: "/#donate" (the home quick-donate card); the projects list until the home page is ported. */}
        <Link href={miaPath("projects", locale)} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-teal-500 font-bold text-white">
          <IconHeart size={18} /> {t("mobileDonate")}
        </Link>
        <button
          type="button"
          onClick={() => openConcierge()}
          aria-label={t("assistant")}
          className="grid h-12 w-12 place-items-center rounded-xl border border-teal-900/15 text-teal-900"
        >
          <Khatam className="h-6 w-6" color={SITE_COLORS.action} />
        </button>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("whatsapp")}
          className="grid h-12 w-12 place-items-center rounded-xl text-white"
          style={{ background: WHATSAPP_GREEN }}
        >
          <IconWhatsapp size={22} />
        </a>
      </div>
    </div>
  );
}
