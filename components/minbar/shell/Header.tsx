"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useLocale, useTranslations } from "next-intl";
import { SITE_CONTACT, phoneFor, telHref } from "@/lib/site-config";
import { LOCALES, SUPPORTED_LOCALES, localeDirection } from "@/lib/locales";
import { SUPPORTED_CURRENCY_OPTIONS } from "@/lib/supported-currencies";
import { CURRENCY_COOKIE_UPDATED_EVENT } from "@/components/CurrencyFromUrlSync";
import { miaPath, routeForPathname, type MinbarRoute } from "@/lib/minbar/routes";
import { useMinbarCartCount } from "@/hooks/useMinbarCart";
import { CART_BUMP_EVENT, CART_TARGET_ATTR } from "@/lib/minbar/cart-feedback";
import { profileHref } from "@/lib/minbar/profile-navigation";
import type { NavCategory } from "@/lib/minbar/categories";
import type { NavSuperCategory } from "@/lib/minbar/super-category";
import { BurakLogo } from "@/components/brand/Motifs";
import { IconBag, IconClose, IconGlobe, IconHeart, IconMail, IconMenu, IconPhone, KindIcon } from "@/components/brand/Icons";

/**
 * Site header, built from the approved design (`../Burak-design/components/Header.tsx`):
 * a petrol top strip (phone, email, quick links, language and currency) above a
 * sticky stone-white bar (wordmark, main navigation, cart, volunteer and donate).
 *
 * Logic kept from the previous header: the shared cart count and its "+1" bump
 * (`CART_BUMP_EVENT`, `CART_TARGET_ATTR` is where added items fly to), the
 * currency cookie shared with `CurrencySelector`, a language switch that stays on
 * the same page, the account door (sign-in when signed out), the admin door, and
 * closing every panel on navigation and on Escape.
 *
 * The design links to one page that is not built yet (media; see
 * docs/PORT_PLAN.md). It carries `route: null` and is left out until it exists.
 */

type NavItem = { key: string; route: MinbarRoute | null; hash?: string; special?: boolean };

/** Design order. `key` is the `Shell.nav.*` label. */
const NAV: readonly NavItem[] = [
  { key: "home", route: "home" },
  { key: "about", route: "about" },
  { key: "projects", route: "projects" },
  { key: "quds", route: "quds" },
  { key: "lamps", route: "lamps", special: true },
  { key: "news", route: "news" },
  { key: "media", route: null },
  { key: "contact", route: "contact" },
];

/** Extra links in the phone menu, after the main navigation (design order). */
const MENU_EXTRA: readonly { label: string; route: MinbarRoute | null }[] = [
  { label: "nav.teachersDay", route: "teachersDay" },
  { label: "nav.reports", route: "reports" },
  { label: "volunteerBtn", route: "volunteer" },
  { label: "footer.monthly", route: "recurring" },
  { label: "zakatCalc", route: "zakatCalculator" },
];

const CURRENCY_SYMBOLS: Record<string, string> = Object.fromEntries(SUPPORTED_CURRENCY_OPTIONS.map((c) => [c.code, c.symbol]));

export interface HeaderProps {
  /** Whether a donor session exists: drives where the account icon points. */
  signedIn?: boolean;
  /** An ADMIN session gets a direct door to the dashboard. */
  isAdmin?: boolean;
  /** Kept for the layout's call signature; the design's header has no category menu. */
  categories?: NavCategory[];
  /** Kept for the layout's call signature. */
  superCategories?: NavSuperCategory[];
}

/** Closes a popover on an outside click or Escape. */
function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);
  return ref;
}

function LanguageSwitcher({ locale, label, onSelect }: { locale: string; label: string; onSelect: (code: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={label}
        className="flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md border border-white/20 bg-white/5 px-2 text-[13px] font-semibold text-teal-200 hover:border-white/40"
      >
        <IconGlobe size={15} />
        <span>{locale.toUpperCase()}</span>
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true" className={open ? "rotate-180" : ""}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ul role="menu" className="absolute end-0 top-full z-50 mt-1.5 w-52 overflow-hidden rounded-xl border border-stone-200 bg-white py-1.5 text-teal-900 shadow-[0_20px_50px_-20px_rgba(0,61,85,.5)]">
          {SUPPORTED_LOCALES.map((code) => (
            <li key={code} role="none">
              <button
                type="button"
                role="menuitem"
                lang={code}
                aria-current={code === locale ? "true" : undefined}
                onClick={() => {
                  setOpen(false);
                  onSelect(code);
                }}
                className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-start text-[15px] hover:bg-stone-50 ${code === locale ? "font-bold text-teal-600" : ""}`}
              >
                <span dir={localeDirection(code)}>{LOCALES[code].nativeLabel}</span>
                <span className="text-xs font-semibold text-stone-600">{code.toUpperCase()}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CurrencySwitcher({ value, label, onSelect }: { value: string; label: string; onSelect: (code: string) => void }) {
  const symbol = CURRENCY_SYMBOLS[value];
  return (
    <label className="relative inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-white/20 bg-white/5 pe-6 ps-2 text-[13px] font-semibold text-teal-200 hover:border-white/40" dir="ltr">
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" suppressHydrationWarning>
        {value}
        <span className="hidden sm:inline">{symbol && symbol !== value ? ` ${symbol}` : ""}</span>
      </span>
      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4" className="pointer-events-none absolute end-2" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
      <select value={value} onChange={(e) => onSelect(e.target.value)} aria-label={label} className="absolute inset-0 cursor-pointer opacity-0" suppressHydrationWarning>
        {SUPPORTED_CURRENCY_OPTIONS.map((c) => (
          <option key={c.code} value={c.code}>
            {c.code} — {c.name}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function Header({ signedIn = false, isAdmin = false }: HeaderProps) {
  const locale = useLocale();
  const dir = localeDirection(locale);
  const t = useTranslations("Shell");
  const tNav = useTranslations("navigation");
  const tBar = useTranslations("Navbar");
  const router = useRouter();
  const pathname = usePathname() || `/${locale}`;
  const current = routeForPathname(pathname);

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currency, setCurrency] = useState("USD");
  const basket = useMinbarCartCount();

  /* Something just went into the basket (`CART_BUMP_EVENT`): the icon jumps and
     a "+1" rises. Toggled off and on again so a quick second add replays. */
  const [cartBump, setCartBump] = useState(false);
  useEffect(() => {
    let timer = 0;
    let frame = 0;
    const onBump = () => {
      setCartBump(false);
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setCartBump(true);
        timer = window.setTimeout(() => setCartBump(false), 1300);
      });
    };
    window.addEventListener(CART_BUMP_EVENT, onBump);
    return () => {
      window.removeEventListener(CART_BUMP_EVENT, onBump);
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Currency lives in the same cookie the rest of the app reads, so this picker
     and `CurrencySelector` elsewhere can never disagree. */
  useEffect(() => {
    const sync = () => {
      const saved = Cookies.get("currency");
      setCurrency(!saved || saved === "DEFAULT" ? "USD" : saved);
    };
    sync();
    window.addEventListener(CURRENCY_COOKIE_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CURRENCY_COOKIE_UPDATED_EVENT, sync);
  }, []);

  /* A new page closes the menu, including via back/forward. */
  useEffect(() => setOpen(false), [pathname]);

  /* The open phone menu covers the page: floating buttons step aside (CSS keys
     off `data-mia-drawer`) and Escape closes it. */
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.setAttribute("data-mia-drawer", "open");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      root.removeAttribute("data-mia-drawer");
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  /* Changing language keeps the visitor on the same page. */
  const selectLocale = (code: string) => {
    const rest = pathname.replace(new RegExp(`^/(${SUPPORTED_LOCALES.join("|")})(?=/|$)`), "");
    router.push(`/${code}${rest || ""}`);
  };

  const selectCurrency = (code: string) => {
    Cookies.set("currency", code, { expires: 365 });
    setCurrency(code);
    window.dispatchEvent(new CustomEvent(CURRENCY_COOKIE_UPDATED_EVENT, { detail: { code } }));
  };

  /* Signed-in donors go straight to their account; everyone else lands on
     sign-in and is returned there afterwards. */
  const accountHref = signedIn ? profileHref(locale) : `/auth/signin?callbackUrl=${encodeURIComponent(profileHref(locale))}`;
  const phone = phoneFor(locale);
  /* Design: "/#donate" (the home quick-donate card). Until the home page is
     ported (PORT_PLAN row 1) the button opens the projects list. */
  const donateHref = miaPath("projects", locale);
  const nav = NAV.filter((n): n is NavItem & { route: MinbarRoute } => n.route !== null);
  const menu = [
    ...nav.map((n) => ({ label: t(`nav.${n.key}`), href: miaPath(n.route, locale) })),
    ...MENU_EXTRA.filter((n) => n.route !== null).map((n) => ({ label: t(n.label), href: miaPath(n.route as MinbarRoute, locale) })),
  ];

  return (
    <>
      <div className="bk-head bg-night text-[13px] text-teal-200" dir={dir}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1 sm:px-5 [&_a]:min-h-8">
          <div className="flex items-center gap-5">
            <a href={telHref(phone)} className="flex items-center gap-1.5 whitespace-nowrap hover:text-teal-300" dir="ltr">
              <IconPhone size={15} /> {phone}
            </a>
            <a href={`mailto:${SITE_CONTACT.email}`} className="hidden items-center gap-1.5 hover:text-teal-300 sm:flex">
              <IconMail size={15} /> {SITE_CONTACT.email}
            </a>
          </div>
          <div className="flex items-center gap-2.5 sm:gap-4">
            <Link href={miaPath("teachersDay", locale)} className="hidden items-center font-semibold text-teal-300 hover:text-teal-400 lg:inline-flex">
              ✦ {t("nav.teachersDay")}
            </Link>
            <span className="hidden h-3 w-px bg-teal-700 lg:inline" />
            <Link href={miaPath("zakatCalculator", locale)} className="hidden items-center hover:text-teal-300 md:inline-flex">
              {t("zakatCalc")}
            </Link>
            <span className="hidden h-3 w-px bg-teal-700 md:inline" />
            <Link href={miaPath("bankAccounts", locale)} className="hidden items-center hover:text-teal-300 md:inline-flex">
              {t("bank")}
            </Link>
            <span className="hidden h-3 w-px bg-teal-700 md:inline" />
            <LanguageSwitcher locale={locale} label={t("language")} onSelect={selectLocale} />
            <CurrencySwitcher value={currency} label={t("currency")} onSelect={selectCurrency} />
          </div>
        </div>
      </div>

      <header
        dir={dir}
        className={`bk-head sticky top-0 z-40 border-b transition-all ${
          scrolled ? "border-stone-200 bg-stone-50/95 shadow-[0_8px_30px_-18px_rgba(0,61,85,.45)] backdrop-blur" : "border-transparent bg-stone-50"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-5 2xl:gap-5">
          <Link
            href={miaPath("home", locale)}
            aria-label={t("nav.home")}
            className="shrink-0"
            onClick={(e) => {
              if (current === "home") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          >
            <BurakLogo locale={locale} className="h-14 md:h-[68px]" />
          </Link>

          <nav aria-label={t("nav.home")} className="hidden min-w-0 flex-1 xl:block">
            <ul className="flex items-center justify-center gap-0.5">
              {nav.map((n) => {
                const active = current === n.route || (n.route === "projects" && current === "projectDetail");
                return (
                  <li key={n.key}>
                    <Link
                      href={miaPath(n.route, locale)}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-2 text-[14px] font-medium transition-colors 2xl:px-3 2xl:text-[15px] ${
                        n.special ? "bg-teal-100 font-bold text-teal-900 hover:bg-teal-300/50" : active ? "text-teal-900" : "text-stone-600 hover:text-teal-700"
                      }`}
                    >
                      {n.special && <KindIcon kind="aqsa" size={17} />}
                      {t(`nav.${n.key}`)}
                      {active && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-teal-500" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ms-auto flex shrink-0 items-center gap-2 xl:ms-0">
            <Link
              href={miaPath("cart", locale)}
              aria-label={t("cart")}
              className={`mia-cart relative grid h-11 w-11 place-items-center rounded-full text-teal-900 hover:bg-teal-100${cartBump ? " mia-cart--bump" : ""}`}
              {...{ [CART_TARGET_ATTR]: "" }}
            >
              <IconBag />
              {cartBump ? (
                <span className="mia-cart-plus" aria-hidden="true">
                  +1
                </span>
              ) : null}
              {basket > 0 && (
                <span className="mia-cart-badge absolute end-1 top-1 grid h-4 min-w-4 place-items-center rounded-lg bg-teal-500 px-1 text-[10px] font-bold text-white">{basket}</span>
              )}
            </Link>
            <Link href={accountHref} aria-label={tNav("account")} title={tNav("account")} className="hidden h-11 w-11 place-items-center rounded-full text-teal-900 hover:bg-teal-100 sm:grid">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="8.5" r="3.6" />
                <path d="M4.5 19.5a7.5 7.5 0 0 1 15 0" />
              </svg>
            </Link>
            {isAdmin ? (
              <Link href="/dashboard" aria-label={tBar("dashboard")} title={tBar("dashboard")} className="hidden h-11 w-11 place-items-center rounded-full text-teal-900 hover:bg-teal-100 sm:grid">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3.5" y="3.5" width="7" height="7" rx="1.4" />
                  <rect x="13.5" y="3.5" width="7" height="7" rx="1.4" />
                  <rect x="3.5" y="13.5" width="7" height="7" rx="1.4" />
                  <rect x="13.5" y="13.5" width="7" height="7" rx="1.4" />
                </svg>
              </Link>
            ) : null}
            <Link
              href={miaPath("volunteer", locale)}
              aria-label={t("volunteerBtn")}
              title={t("volunteerBtn")}
              className="hidden h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-teal-500/40 bg-teal-50 px-3 text-[15px] font-semibold text-teal-900 hover:border-teal-500 hover:bg-teal-100 md:flex 2xl:px-4"
            >
              <IconHeart size={18} /> <span className="xl:hidden 2xl:inline">{t("volunteerBtn")}</span>
            </Link>
            <Link
              href={donateHref}
              className="btn-shine flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-teal-500 px-4 text-[15px] font-bold text-white shadow-[0_6px_20px_-8px_rgba(0,125,165,.9)] hover:bg-teal-600 2xl:px-5"
            >
              {t("donateNow")}
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full text-teal-900 hover:bg-teal-100 xl:hidden"
              aria-label={open ? t("closeMenu") : t("openMenu")}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-stone-200 bg-stone-50 xl:hidden">
            <ul className="mx-auto grid max-w-7xl gap-1 px-5 py-4 sm:grid-cols-2">
              {menu.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="block rounded-xl px-4 py-3 text-lg font-medium text-teal-900 hover:bg-teal-100">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={accountHref} className="block rounded-xl px-4 py-3 text-lg font-medium text-teal-900 hover:bg-teal-100">
                  {tNav("account")}
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
