"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getProject } from "@/lib/data";
import { localeOf, tx } from "@/lib/i18n";
import { useI18n } from "@/lib/lang-context";
import { useCurrency } from "@/lib/currency";
import { allOrders, type Order } from "@/lib/orders";
import { u } from "@/lib/ui14";
import { IconArrow, IconAward } from "./Icons";

export default function AccountView() {
  const { lang, href, t } = useI18n();
  const C$ = useCurrency();
  const [orders, setOrders] = useState<Order[] | null>(null);
  useEffect(() => setOrders(allOrders()), []);
  if (orders === null) return <div className="h-40 animate-pulse rounded-2xl bg-stone-100" />;
  if (!orders.length)
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
        <p className="text-lg text-muted">{u("accEmpty", lang)}</p>
        <Link href={href("/projects")} className="mt-5 inline-flex h-12 items-center gap-2 rounded-lg bg-accent-500 px-6 font-bold text-white hover:bg-accent-600">
          {t.common.allProjects} <IconArrow size={18} />
        </Link>
      </div>
    );
  const total = orders.reduce((s, o) => s + o.total, 0);
  return (
    <div className="grid gap-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-teal-900 p-5 text-white">
          <p className="text-sm text-teal-100">{u("accT", lang).split("—").pop()?.trim()}</p>
          <p className="num mt-1 font-kufi text-3xl font-bold">{orders.length}</p>
        </div>
        <div className="rounded-2xl bg-accent-500 p-5 text-white">
          <p className="text-sm text-accent-100">{t.cart.total}</p>
          <p className="num mt-1 font-kufi text-3xl font-bold" dir="ltr">{C$.money(total)}</p>
        </div>
      </div>
      <ul className="grid gap-3">
        {orders.map((o) => (
          <li key={o.ref} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5">
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2 text-sm text-muted">
                <span className="font-mono" dir="ltr">{o.ref}</span> ·
                <span>{new Date(o.date).toLocaleDateString(localeOf(lang), { day: "numeric", month: "long", year: "numeric" })}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${o.pay === "bank" ? "bg-amber-100 text-amber-800" : "bg-teal-100 text-teal-800"}`}>
                  {o.pay === "bank" ? u("accBank", lang) : u("accCard", lang)}
                </span>
              </p>
              <p className="mt-1 font-semibold text-teal-900">{o.items.map((it) => tx(getProject(it.slug)?.title ?? it.slug, lang)).join(" · ")}</p>
            </div>
            <div className="flex items-center gap-4">
              <b className="num text-xl text-teal-900" dir="ltr">{C$.money(o.total, { code: o.currency ?? "USD" })}</b>
              <Link href={href(`/documents?ref=${o.ref}`)} className="flex h-11 items-center gap-2 rounded-lg border border-teal-500/40 px-4 font-semibold text-teal-900 hover:bg-teal-50">
                <IconAward size={18} /> {u("accView", lang)}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
