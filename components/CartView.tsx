"use client";

import { useCurrency } from "@/lib/currency";
import Link from "next/link";
import { getProject, projectPath } from "@/lib/data";
import { tx } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/lang-context";
import { IconArrow, IconClose, IconRepeat, KindIcon } from "./Icons";
import SmartImg from "./SmartImg";
import { useEffect, useState } from "react";
import { lastOrder } from "@/lib/orders";
import { u } from "@/lib/ui14";

export default function CartView() {
  const { lang, t, f, href } = useI18n();
  const C$ = useCurrency();
  const C = t.cart;
  const { items, remove, update, total, ready, add } = useCart();
  const dots = ["#3aafc9", "#c99a2e", "#8acbda", "#64b6d0", "#aeddec"];
  // «كرّر تبرعك الأخير»: أول مشروع من آخر طلب محفوظ على الجهاز
  const [last, setLast] = useState<{ slug: string; amount: number; label: string } | null>(null);
  useEffect(() => {
    const o = lastOrder();
    const it = o?.items?.[0];
    const p = it && getProject(it.slug);
    if (it && p) setLast({ slug: it.slug, amount: it.amount, label: tx(p.title, lang) });
  }, [lang]);
  const repeat = () => { if (last) { add({ slug: last.slug, amount: last.amount, freq: "once" }); setLast(null); } };

  if (!ready) return <div className="h-60 animate-pulse rounded-2xl bg-stone-100" />;
  if (!items.length)
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
        <p className="text-lg text-muted">{C.empty}</p>
        <Link href={href("/projects")} className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-teal-900 px-6 font-bold text-white">{C.browse} <IconArrow size={18} /></Link>
      </div>
    );

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <ul className="space-y-4">
        {items.map((it) => {
          const p = getProject(it.slug);
          if (!p) return null;
          return (
            <li key={it.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4">
              <span className="relative grid h-20 w-24 shrink-0 place-items-center overflow-hidden rounded-xl bg-teal-700 text-accent-300">
                <KindIcon kind={p.kind} size={30} />
                <SmartImg src={p.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
              </span>
              <div className="min-w-0 flex-1 basis-[calc(100%-7rem)] sm:basis-0">
                <Link href={href(projectPath(p.slug))} className="font-kufi text-lg font-bold text-teal-900 hover:text-teal-700">{tx(p.title, lang)}</Link>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <div className="inline-grid grid-cols-2 gap-1 rounded-xl bg-stone-100 p-1 text-sm">
                    {(["once", "monthly"] as const).map((f) => (
                      <button key={f} disabled={f === "monthly" && !p.monthly} aria-pressed={it.freq === f} onClick={() => update(it.id, { freq: f })}
                        className={`h-8 whitespace-nowrap rounded-lg px-3 font-semibold disabled:opacity-40 ${it.freq === f ? "bg-teal-900 text-white" : "text-teal-900"}`}>
                        {f === "once" ? t.common.once : t.common.monthly}
                      </button>
                    ))}
                  </div>
                  {it.freq === "monthly" && <span className="flex items-center gap-1 text-xs font-semibold text-teal-700"><IconRepeat size={13} /> {C.monthlyNote}{it.months ? ` · ${f.prog.monthsN.replace("{n}", String(it.months))}` : ""}</span>}
                </div>
              </div>
              <label className="relative ms-auto sm:ms-0">
                <span className="sr-only">{t.donate.amount.replace("{c}", C$.name)}</span>
                <input inputMode="numeric" value={Math.round(C$.toLocal(it.amount))} onChange={(e) => update(it.id, { amount: C$.toUsd(Number(e.target.value.replace(/[^\d]/g, "")) || 0) })}
                  className="num h-12 w-32 rounded-xl border border-stone-300 bg-stone-50 pe-8 ps-3 text-lg font-bold text-teal-900" />
                <span className="pointer-events-none absolute inset-y-0 end-3 grid place-items-center font-bold text-muted">{C$.symbol}</span>
              </label>
              <button onClick={() => remove(it.id)} aria-label={C.remove} className="grid h-11 w-11 place-items-center rounded-full text-muted hover:bg-stone-100 hover:text-teal-900">
                <IconClose size={18} />
              </button>
            </li>
          );
        })}
        <li>
          <Link href={href("/projects")} className="inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-900">+ {C.continue}</Link>
        </li>
      </ul>
      <aside className="h-fit lg:sticky lg:top-28">
        <div className="receipt-edge relative rounded-t-2xl bg-teal-900 p-6 pb-9 text-white">
          <div className="flex items-baseline justify-between">
            <p className="font-kufi text-xl font-bold">{u("receipt", lang)}</p>
            <p className="text-xs text-teal-100/70">{u("receiptSub", lang)}</p>
          </div>
          <ul className="mt-4 space-y-2.5 border-y border-dashed border-white/20 py-4 text-sm">
            {items.map((it, i) => {
              const p = getProject(it.slug);
              return (
                <li key={it.id} className="flex items-center justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="h-2 w-2 shrink-0 rounded-sm" style={{ background: dots[i % dots.length] }} />
                    <span className="truncate">{p ? tx(p.title, lang) : it.slug}</span>
                    {it.freq === "monthly" && <IconRepeat size={12} className="shrink-0 text-accent-300" />}
                  </span>
                  <b className="num shrink-0" dir="ltr">{C$.money(it.amount)}</b>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex items-end justify-between">
            <p className="text-sm font-bold text-accent-300">{C.total}</p>
            <p className="num text-4xl font-bold" dir="ltr">{C$.money(total)}</p>
          </div>
          <Link href={href("/checkout")} className="btn-shine mt-6 flex h-14 items-center justify-center gap-2 rounded-2xl bg-accent-500 text-lg font-bold text-white hover:bg-accent-600">
            {C.checkout} <IconArrow size={20} />
          </Link>
        </div>
        {last && (
          <button type="button" onClick={repeat} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-teal-500/50 px-4 py-3 text-sm font-semibold text-teal-700 hover:bg-teal-50">
            <IconRepeat size={16} /> {u("repeat", lang)} · {last.label} <b className="num" dir="ltr">{C$.money(last.amount)}</b>
          </button>
        )}
      </aside>
    </div>
  );
}
