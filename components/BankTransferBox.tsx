"use client";

import Link from "next/link";
import { useState } from "react";
import { orgContent } from "@/lib/data";
import { useI18n } from "@/lib/lang-context";
import { u } from "@/lib/ui14";
import { IconArrow, IconBank } from "./Icons";
import type { CurrencyCode } from "@/lib/currency";

/** الحسابات المناسبة لعملة الطلب + الرقم المرجعي، تظهر بعد اختيار «تحويل بنكي» */
export default function BankTransferBox({ refNo, currency, amount }: { refNo: string; currency?: CurrencyCode; amount: string }) {
  const { lang, href } = useI18n();
  const [copied, setCopied] = useState("");
  const cur = currency === "TRY" ? "TL" : currency === "EUR" ? "EUR" : "USD";
  const copy = async (s: string) => {
    try { await navigator.clipboard.writeText(s.replace(/\s/g, "")); } catch {}
    setCopied(s);
    setTimeout(() => setCopied(""), 1800);
  };
  const Btn = ({ v }: { v: string }) => (
    <button type="button" onClick={() => copy(v)} className="shrink-0 rounded-md border border-white/25 px-2.5 py-1 text-xs font-bold hover:bg-white/10">
      {copied === v ? u("copied", lang) : u("copy", lang)}
    </button>
  );
  return (
    <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-accent-300/40 bg-white/5 p-5 text-start">
      <p className="flex items-center gap-2 font-kufi text-xl font-bold text-accent-300"><IconBank size={22} /> {u("bankT", lang)}</p>
      <p className="mt-2 text-sm leading-7 text-teal-100">{u("bankD", lang)}</p>
      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3">
        <span className="text-sm">Ref: <b className="font-mono text-accent-300" dir="ltr">{refNo}</b> · <b className="num" dir="ltr">{amount}</b></span>
        <Btn v={refNo} />
      </div>
      <ul className="mt-3 space-y-2">
        {orgContent.banks.map((b) => {
          const a = b.accounts.find((x) => x.currency === cur) ?? b.accounts[0];
          return (
            <li key={b.bank} className="rounded-xl bg-white/5 px-4 py-3">
              <p className="text-sm font-bold">{b.bank} <span className="font-normal text-teal-100/70">· {a.currency} · SWIFT {b.swift}</span></p>
              <div className="mt-1 flex items-center justify-between gap-3">
                <span className="font-mono text-[13px] tracking-wide sm:text-sm" dir="ltr">{a.iban}</span>
                <Btn v={a.iban} />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-xs text-teal-100/70">Burak Mukaddes Mekanları Tanıtma ve Kültür Derneği</p>
      <Link href={href("/contact#bank")} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-accent-300 hover:underline">{u("allAccounts", lang)} <IconArrow size={14} /></Link>
    </div>
  );
}
