"use client";

import { isRtl, locales } from "@/lib/i18n";
import CurrencySwitcher from "./CurrencySwitcher";
import LangSwitcher from "./LangSwitcher";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { BurakLogo } from "./Motifs";
import { IconBag, IconBank, IconClose, IconHeart, IconMail, IconMenu, IconPhone, IconRepeat, KindIcon } from "./Icons";
import { contact, type Kind } from "@/lib/data";
import { type Lang } from "@/lib/i18n";
import { useI18n } from "@/lib/lang-context";
import { useCart } from "@/lib/cart";
import { u } from "@/lib/ui14";

type Item = { href: string; label: string; kind?: Kind; icon?: React.ReactNode };
type Group = { key: string; label: string; href: string; items?: Item[]; mega?: boolean };

const langRe = new RegExp(`^/(${locales.join("|")})(?=/|$)`);

const IconUser = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
);
const Chevron = ({ open }: { open?: boolean }) => (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

/** رابط اللغة يحافظ على الصفحة والفلاتر (?region, ?kind …) */
function LangLinks() {
  const sp = useSearchParams();
  const path = usePathname() || "/";
  const rest = path.replace(langRe, "") || "/";
  const q = sp?.toString();
  const langLink = (l: Lang) => `/${l}${rest === "/" ? "" : rest}${q ? `?${q}` : ""}`;
  return <LangSwitcher hrefFor={langLink} />;
}

function NavGroup({ g, active, h }: { g: Group; active: boolean; h: (p: string) => string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = () => { if (timer.current) clearTimeout(timer.current); setOpen(true); };
  const hide = () => { timer.current = setTimeout(() => setOpen(false), 120); };
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDoc = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDoc);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onDoc); };
  }, [open]);
  const cls = `relative flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-semibold transition-colors ${active || open ? "text-teal-900" : "text-muted hover:text-teal-700"}`;
  if (!g.items)
    return (
      <li>
        <Link href={h(g.href)} className={cls}>
          {g.label}
          {active && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent-500" />}
        </Link>
      </li>
    );
  return (
    <li ref={ref} className="relative" onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && hide()}>
      <button type="button" className={cls} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((v) => !v)}>
        {g.label} <Chevron open={open} />
        {active && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent-500" />}
      </button>
      <div
        className={`absolute start-1/2 top-full z-50 pt-3 transition duration-200 ltr:-translate-x-1/2 rtl:translate-x-1/2 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
      >
        <ul className={`rounded-2xl border border-stone-200 bg-white p-2 shadow-[0_24px_60px_-24px_rgba(0,61,85,.45)] ${g.mega ? "grid w-[520px] grid-cols-2 gap-1" : "w-64"}`}>
          {g.items.map((it, i) => (
            <li key={it.href} className={g.mega && i === g.items!.length - 1 ? "col-span-2 border-t border-stone-100 pt-1" : ""}>
              <Link
                href={h(it.href)}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-teal-900 hover:bg-teal-50"
              >
                {(it.kind || it.icon) && (
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-700">
                    {it.kind ? <KindIcon kind={it.kind} size={20} /> : it.icon}
                  </span>
                )}
                {it.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Header() {
  const { lang, t, href } = useI18n();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname() || `/${lang}`;
  const rest = path.replace(langRe, "") || "/";
  const U = (k: Parameters<typeof u>[0]) => u(k, lang);

  const groups: Group[] = [
    {
      key: "corp", label: U("corporate"), href: "/about",
      items: [
        { href: "/about#about", label: U("aboutUs") },
        { href: "/about#vision", label: U("visionMission") },
        { href: "/about#president", label: U("presMsg") },
        { href: "/about#board", label: U("board") },
        { href: "/reports", label: U("reports") },
        { href: "/contact#bank", label: U("bank") },
      ],
    },
    {
      key: "proj", label: U("projects"), href: "/projects", mega: true,
      items: [
        { href: "/projects?region=quds", label: U("qudsProjects"), kind: "aqsa" },
        { href: "/projects?region=gaza", label: U("gazaProjects"), kind: "food" },
        { href: "/zakat", label: U("zakat"), kind: "zakat" },
        { href: "/monthly", label: U("monthly"), icon: <IconRepeat size={20} /> },
        { href: "/lamps", label: U("lamps"), kind: "aqsa" },
        { href: "/teachers-day", label: U("teachers"), kind: "education" },
        { href: "/projects", label: U("allProjects"), kind: "support" },
      ],
    },
    {
      key: "news", label: U("news"), href: "/news",
      items: [
        { href: "/news", label: U("newsOnly") },
        { href: "/media", label: U("media") },
      ],
    },
    { key: "contact", label: U("contact"), href: "/contact" },
  ];
  const isActive = (g: Group) => rest.startsWith(g.href) || !!g.items?.some((i) => {
    const b = i.href.split(/[?#]/)[0];
    return b !== "/contact" && rest.startsWith(b);
  });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const phone = lang === "tr" ? { v: contact.phoneTr, h: contact.phoneTrHref } : { v: contact.phone, h: contact.phoneHref };

  return (
    <>
      <div className="bg-night text-[13px] text-teal-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1 sm:px-5 [&_a]:min-h-8">
          <div className="flex items-center gap-4 sm:gap-5">
            <a href={contact.landlineHref} className="flex items-center gap-1.5 whitespace-nowrap hover:text-accent-300" dir="ltr" title={U("landline")}>
              <IconPhone size={15} /> {contact.landline}
            </a>
            <a href={phone.h} className="hidden items-center gap-1.5 whitespace-nowrap hover:text-accent-300 lg:flex" dir="ltr">
              <IconPhone size={15} /> {phone.v}
            </a>
            <a href={`mailto:${contact.email}`} className="hidden items-center gap-1.5 hover:text-accent-300 md:flex">
              <IconMail size={15} /> {contact.email}
            </a>
          </div>
          <div className="flex items-center gap-2.5 sm:gap-4">
            <Link href={href("/contact#bank")} className="hidden items-center gap-1.5 hover:text-accent-300 md:inline-flex">
              <IconBank size={15} /> {t.common.bank}
            </Link>
            <span className="hidden h-3 w-px bg-teal-700 md:inline" />
            <Suspense fallback={<span className="w-14" />}>
              <LangLinks />
            </Suspense>
            <CurrencySwitcher />
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 border-b transition-all ${
          scrolled ? "border-stone-200 bg-stone-50/95 shadow-[0_8px_30px_-18px_rgba(0,61,85,.45)] backdrop-blur" : "border-transparent bg-stone-50"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-5">
          <Link href={href("/")} aria-label={t.meta.org} className="shrink-0">
            <BurakLogo latin={!isRtl(lang)} className="h-14 md:h-[64px]" />
          </Link>

          <nav aria-label={U("corporate")} className="hidden min-w-0 flex-1 xl:block">
            <ul className="flex items-center justify-center gap-0.5">
              {groups.map((g) => (
                <NavGroup key={g.key} g={g} active={isActive(g)} h={href} />
              ))}
            </ul>
          </nav>

          <div className="ms-auto flex shrink-0 items-center gap-1.5 xl:ms-0 2xl:gap-2">
            <Link href={href("/account")} aria-label={U("login")} title={U("login")} className="hidden h-11 items-center gap-1.5 rounded-full px-2.5 text-[14px] font-semibold text-teal-900 hover:bg-teal-100 sm:flex">
              <IconUser /> <span className="hidden 2xl:inline">{U("login")}</span>
            </Link>
            <Link href={href("/cart")} aria-label={t.common.cart} className="relative grid h-11 w-11 place-items-center rounded-full text-teal-900 hover:bg-teal-100">
              <IconBag />
              {count > 0 && (
                <span className="absolute end-1 top-1 grid h-4 min-w-4 place-items-center rounded-lg bg-accent-500 px-1 text-[10px] font-bold text-white">{count}</span>
              )}
            </Link>
            <Link
              href={href("/#donate")}
              className="btn-shine flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-accent-500 px-4 text-[15px] font-bold text-white shadow-[0_6px_20px_-8px_rgba(0,125,165,.9)] hover:bg-accent-600 2xl:px-5"
            >
              <IconHeart size={18} /> {U("donate")}
            </Link>
            <Link
              href={href("/quds")}
              className="hidden h-11 items-center gap-1.5 whitespace-nowrap rounded-lg bg-accent-100 px-3 text-[15px] font-bold text-accent-700 ring-1 ring-accent-300/60 hover:bg-accent-300/50 lg:flex"
            >
              <KindIcon kind="aqsa" size={18} /> {U("qudsBtn")}
            </Link>
            <Link
              href={href("/volunteer#form")}
              className="hidden h-11 items-center whitespace-nowrap rounded-lg border border-teal-500/40 bg-teal-50 px-3 text-[15px] font-semibold text-teal-900 hover:border-teal-500 hover:bg-teal-100 md:flex"
            >
              {U("join")}
            </Link>
            <button
              className="grid h-11 w-11 place-items-center rounded-full text-teal-900 hover:bg-teal-100 xl:hidden"
              aria-label={open ? t.common.closeMenu : t.common.openMenu}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>

        {open && (
          <nav aria-label={U("corporate")} className="max-h-[75vh] overflow-y-auto border-t border-stone-200 bg-stone-50 xl:hidden">
            <div className="mx-auto grid max-w-7xl gap-5 px-5 py-5 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-wrap gap-2 sm:col-span-2 lg:col-span-3">
                <Link href={href("/quds")} className="flex h-11 items-center gap-1.5 rounded-lg bg-accent-100 px-4 font-bold text-accent-700"><KindIcon kind="aqsa" size={18} /> {U("qudsBtn")}</Link>
                <Link href={href("/volunteer#form")} className="flex h-11 items-center rounded-lg border border-teal-500/40 bg-teal-50 px-4 font-semibold text-teal-900">{U("join")}</Link>
                <Link href={href("/account")} className="flex h-11 items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-4 font-semibold text-teal-900"><IconUser size={18} /> {U("login")}</Link>
              </div>
              {groups.map((g) => (
                <div key={g.key}>
                  <Link href={href(g.href)} className="block px-2 pb-1 font-kufi text-lg font-bold text-teal-900">{g.label}</Link>
                  {g.items && (
                    <ul className="grid gap-0.5">
                      {g.items.map((it) => (
                        <li key={it.href}>
                          <Link href={href(it.href)} className="block rounded-xl px-3 py-2.5 font-medium text-muted hover:bg-teal-100 hover:text-teal-900">
                            {it.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
