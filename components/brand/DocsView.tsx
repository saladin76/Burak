"use client";

import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { IconAward, IconPrint } from "./Icons";

export interface DocsTab {
  key: string;
  label: string;
  /** The server's PDF of this document, carrying the access token. */
  pdfHref: string;
  /** `@page` size and sheet print rules for this document. */
  printCss: string;
  node: ReactNode;
}

/* Print only the active sheet: hide the site shell, the page hero and the toolbar. */
const SHELL_PRINT_CSS = `
@media print {
  html, body { background: #fff !important; margin: 0 !important; padding: 0 !important; height: auto !important; }
  .mia-scope .bk-head, .mia-scope .bk-foot, .no-print, [data-hero],
  .mia-scope [data-quick-donate], .mia-scope .mia-quick-dock, .mia-scope .mia-cart-reminder { display: none !important; }
  .mia-scope main { padding: 0 !important; }
  .docs-wrap { padding: 0 !important; margin: 0 !important; max-width: none !important; }
  * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
}`;

const DownloadIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16" />
  </svg>
);
const ShareIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
  </svg>
);

/**
 * The tabbed shell of the documents page (design `components/DocsView.tsx`):
 * one tab per document of a real donation, the design's toolbar (print, plus
 * the server PDF and sharing), and the active sheet. The sheets are rendered on
 * the server and passed in; every tab stays mounted and only the active one
 * shows, so printing prints just that sheet.
 */
export default function DocsView({
  tabs,
  initial = 0,
  extra,
  footer,
  base,
}: {
  tabs: DocsTab[];
  initial?: number;
  /** Further downloads with no sheet of their own (gift certificates). */
  extra?: Array<{ key: string; label: string; href: string }>;
  footer?: ReactNode;
  /** Common screen CSS the sheets need (container-query rules). */
  base?: string;
}) {
  const t = useTranslations("BrandDocs");
  const [tab, setTab] = useState(initial >= 0 && initial < tabs.length ? initial : 0);
  const [copied, setCopied] = useState(false);
  const active = tabs[tab];

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
        return;
      }
    } catch {
      /* Dismissed share sheet: fall through to copying. */
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const outline = "flex h-12 items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 font-semibold text-teal-900 hover:border-teal-500";

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: SHELL_PRINT_CSS + (base ?? "") + (active?.printCss ?? "") }} />
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" className="flex flex-wrap gap-2">
          {tabs.map((d, i) => (
            <button
              key={d.key}
              type="button"
              role="tab"
              aria-selected={tab === i}
              onClick={() => setTab(i)}
              className={`flex h-11 items-center gap-2 rounded-lg px-5 text-[15px] font-semibold ${tab === i ? "bg-teal-900 text-white" : "border border-stone-300 bg-white text-teal-900 hover:border-teal-500"}`}
            >
              <IconAward size={18} /> {d.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={share} className={outline} aria-live="polite">
            {ShareIcon} {copied ? t("copied") : t("share")}
          </button>
          {active && (
            <a href={active.pdfHref} download className={outline}>
              {DownloadIcon} {t("download")}
            </a>
          )}
          <button type="button" onClick={() => window.print()} className="flex h-12 items-center gap-2 rounded-lg bg-accent-500 px-6 font-bold text-white hover:bg-accent-600">
            <IconPrint size={20} /> {t("print")}
          </button>
        </div>
      </div>

      {tabs.map((d, i) => (
        <div key={d.key} role="tabpanel" className={i === tab ? "print-area" : "hidden"}>
          {d.node}
        </div>
      ))}

      {extra && extra.length > 0 && (
        <div className="no-print mt-6 flex flex-wrap justify-center gap-2">
          {extra.map((x) => (
            <a key={x.key} href={x.href} download className={outline}>
              {DownloadIcon} {x.label}
            </a>
          ))}
        </div>
      )}
      {footer && <div className="no-print mt-6 text-center text-sm text-stone-600">{footer}</div>}
    </div>
  );
}
