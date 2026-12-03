"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { SITE_COLORS, SITE_CONTACT, SOCIAL_HANDLE, WHATSAPP_URL, siteName, socialLinksFor, telHref, type SocialNetwork } from "@/lib/site-config";
import { localeDirection } from "@/lib/locales";
import { miaPath, type MinbarRoute } from "@/lib/minbar/routes";
import type { NavCategory } from "@/lib/minbar/categories";
import { BurakLogo, GivingRings, QudsSkyline } from "@/components/brand/Motifs";
import {
  IconBank,
  IconFacebook,
  IconInstagram,
  IconMail,
  IconPhone,
  IconPin,
  IconShield,
  IconTiktok,
  IconWhatsapp,
  IconX,
  IconYoutube,
} from "@/components/brand/Icons";

/**
 * Site footer, built from the approved design (`../Burak-design/components/Footer.tsx`):
 * a petrol band under a Jerusalem skyline, with the khatam pattern and the
 * "giving rings", four columns (identity, the foundation, give, contact) and the
 * copyright rule. The WhatsApp button pinned to the start edge on large screens
 * comes from the design's layout.
 *
 * The link to the one design page not built yet (media; see docs/PORT_PLAN.md)
 * carries `route: null` and is left out until it exists.
 */

type FooterLink = { label: string; route: MinbarRoute | null; hash?: string; query?: string };

const ORG_LINKS: readonly FooterLink[] = [
  { label: "nav.about", route: "about" },
  { label: "footer.vision", route: "about", hash: "vision" },
  { label: "nav.reports", route: "reports" },
  { label: "nav.news", route: "news" },
  { label: "nav.media", route: null },
  { label: "nav.volunteer", route: "volunteer" },
  { label: "footer.faq", route: "contact", hash: "faq" },
];

const GIVE_LINKS: readonly FooterLink[] = [
  { label: "footer.qudsProjects", route: "projects", query: "region=quds" },
  { label: "footer.gazaRelief", route: "projects", query: "region=gaza" },
  { label: "zakatCalc", route: "zakatCalculator" },
  { label: "footer.monthly", route: "recurring" },
  { label: "cart", route: "cart" },
  { label: "bank", route: "bankAccounts" },
];

const SOCIAL_ICONS: Partial<Record<SocialNetwork, ReactNode>> = {
  facebook: <IconFacebook size={19} />,
  instagram: <IconInstagram size={19} />,
  x: <IconX size={17} />,
  tiktok: <IconTiktok size={19} />,
  youtube: <IconYoutube size={19} />,
};

/** WhatsApp's own green: a third-party brand colour, not part of the identity. */
const WHATSAPP_GREEN = "#1f9d55";

export interface FooterProps {
  /** Kept for the layout's call signature; the design's footer uses `Shell.footer.about`. */
  tagline?: string;
  /** Kept for the layout's call signature; the design's footer has no category band. */
  categories?: NavCategory[];
}

export default function Footer(props: FooterProps) {
  void props; // the layout still passes tagline and categories; the design footer does not use them
  const locale = useLocale();
  const dir = localeDirection(locale);
  const t = useTranslations("Shell");
  const href = (l: FooterLink) => `${miaPath(l.route as MinbarRoute, locale)}${l.query ? `?${l.query}` : ""}${l.hash ? `#${l.hash}` : ""}`;
  const linkCls = "inline-block py-1 hover:text-teal-300";
  const iconLink = "flex items-center gap-2 hover:text-teal-300";
  const roundCls = "grid h-11 w-11 place-items-center rounded-full border border-teal-700 hover:border-teal-300 hover:text-teal-300";
  const columns = [
    { title: t("footer.org"), links: ORG_LINKS },
    { title: t("footer.give"), links: GIVE_LINKS },
  ];

  return (
    <>
      <footer className="bk-foot relative mt-24 bg-night text-teal-200" dir={dir}>
        <QudsSkyline className="absolute inset-x-0 -top-[59px] h-[60px] w-full" color={SITE_COLORS.navy} />
        <div className="pattern-khatam absolute inset-0 opacity-[.07]" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <GivingRings className="absolute -bottom-40 end-[-140px] h-[560px] w-[560px]" opacity={0.14} rings={8} />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-16 lg:pb-8">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
            <div>
              <BurakLogo locale={locale} light className="h-24" />
              <p className="mt-5 max-w-sm leading-8 text-teal-200/85">{t("footer.about")}</p>
              <p className="mt-4 font-kufi text-xl text-teal-300">{t("slogan")}</p>
            </div>

            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="mb-4 font-kufi text-lg font-bold text-white">{col.title}</h2>
                <ul className="space-y-1">
                  {col.links
                    .filter((l) => l.route !== null)
                    .map((l) => (
                      <li key={l.label}>
                        <Link className={linkCls} href={href(l)}>
                          {t(l.label)}
                        </Link>
                      </li>
                    ))}
                </ul>
              </nav>
            ))}

            <div>
              <h2 className="mb-4 font-kufi text-lg font-bold text-white">{t("footer.contact")}</h2>
              <ul className="space-y-3">
                <li>
                  <a href={telHref(SITE_CONTACT.landline)} className={iconLink}>
                    <IconPhone size={18} /> <span dir="ltr">{SITE_CONTACT.landline}</span>
                  </a>
                </li>
                <li>
                  <a href={telHref(SITE_CONTACT.phone)} className={iconLink}>
                    <IconPhone size={18} /> <span dir="ltr">{SITE_CONTACT.phone}</span>
                  </a>
                </li>
                <li>
                  <a href={telHref(SITE_CONTACT.phoneTr)} className={iconLink}>
                    <IconPhone size={18} /> <span dir="ltr">{SITE_CONTACT.phoneTr}</span> <span className="text-xs text-teal-200/60">{t("footer.trSupport")}</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE_CONTACT.email}`} className={iconLink}>
                    <IconMail size={18} /> {SITE_CONTACT.email}
                  </a>
                </li>
                <li>
                  <Link href={miaPath("bankAccounts", locale)} className={iconLink}>
                    <IconBank size={18} /> {t("bank")}
                  </Link>
                </li>
                <li className="flex items-start gap-2 text-sm leading-6 text-teal-200/80" lang="tr" dir="ltr">
                  <IconPin size={18} className="mt-0.5 shrink-0" /> {SITE_CONTACT.address}
                </li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {socialLinksFor(locale)
                  .filter((s) => SOCIAL_ICONS[s.network])
                  .map((s) => (
                    <a key={s.network} aria-label={t(`social.${s.network}`)} href={s.href} target="_blank" rel="noopener noreferrer" className={roundCls}>
                      {SOCIAL_ICONS[s.network]}
                    </a>
                  ))}
                <a aria-label={t("social.whatsapp")} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={roundCls}>
                  <IconWhatsapp size={19} />
                </a>
              </div>
              <p className="mt-3 text-xs leading-6 text-teal-200/60" dir="ltr">
                AR @{SOCIAL_HANDLE.ar} · TR @{SOCIAL_HANDLE.tr} · EN @{SOCIAL_HANDLE.en}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 text-sm text-teal-200/70 md:flex-row">
            <p>
              © {new Date().getFullYear()} {siteName(locale)} — <span lang="tr">{SITE_CONTACT.legalName}</span>. {t("footer.rights")}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <span className="flex items-center gap-1.5">
                <IconShield size={16} /> {t("footer.secure")}
              </span>
              <Link href={miaPath("privacy", locale)} className="inline-block py-1 hover:text-teal-300">
                {t("footer.privacy")}
              </Link>
              <Link href={miaPath("cookies", locale)} className="inline-block py-1 hover:text-teal-300">
                {t("footer.cookies")}
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("whatsapp")}
        className="bk-wa-fab no-print fixed bottom-5 start-5 z-30 hidden h-14 w-14 place-items-center rounded-full text-white shadow-lg hover:scale-105 lg:grid"
        style={{ background: WHATSAPP_GREEN }}
      >
        <IconWhatsapp size={28} />
      </a>
    </>
  );
}
