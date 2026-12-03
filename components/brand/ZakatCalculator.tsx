"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { IconArrow } from "./Icons";

/**
 * Zakat-on-wealth calculator from the approved design (`components/ZakatCalculator.tsx`):
 * nisab of 85 g of gold or 595 g of silver at the prices the donor enters, and a
 * due of a quarter of a tenth (2.5%). Every figure is in the visitor's currency;
 * "pay this amount" hands the due to the giving form above (`ZAKAT_AMOUNT_EVENT`).
 */
export const ZAKAT_AMOUNT_EVENT = "burak:zakat-amount";

const NISAB_GOLD_G = 85;
const NISAB_SILVER_G = 595;
const FIELDS = [
  { k: "cash", unit: "money" },
  { k: "goldG", unit: "g" },
  { k: "silverG", unit: "g" },
  { k: "trade", unit: "money" },
  { k: "receivable", unit: "money" },
  { k: "debts", unit: "money" },
] as const;
type K = (typeof FIELDS)[number]["k"] | "goldPrice" | "silverPrice";

export default function ZakatCalculator() {
  const t = useTranslations("Brand");
  const { formatLocal, symbol } = useMinbarMoney();
  const M = (x: number) => formatLocal(Math.round(x), { maximumFractionDigits: 0 });
  const [v, setV] = useState<Record<K, string>>({ cash: "", goldG: "", silverG: "", trade: "", receivable: "", debts: "", goldPrice: "", silverPrice: "" });
  const [basis, setBasis] = useState<"gold" | "silver">("gold");
  const n = (k: K) => Number(v[k]) || 0;

  const r = useMemo(() => {
    const num = (k: K) => Number(v[k]) || 0;
    const assets = num("cash") + num("goldG") * num("goldPrice") + num("silverG") * num("silverPrice") + num("trade") + num("receivable");
    const net = Math.max(0, assets - num("debts"));
    const nisab = basis === "gold" ? NISAB_GOLD_G * num("goldPrice") : NISAB_SILVER_G * num("silverPrice");
    const due = nisab > 0 && net >= nisab ? net * 0.025 : 0;
    return { assets, net, nisab, due };
  }, [v, basis]);

  const set = (k: K) => (e: React.ChangeEvent<HTMLInputElement>) => setV((s) => ({ ...s, [k]: e.target.value.replace(/[^\d.]/g, "") }));
  const priceMissing = basis === "gold" ? !n("goldPrice") : !n("silverPrice");

  const field = (k: K, label: string, unit: string) => (
    <label key={k} className="grid gap-1.5 text-sm font-semibold text-stone-600">
      {label}
      <span className="relative">
        <input inputMode="decimal" value={v[k]} onChange={set(k)} placeholder="0" className="h-12 w-full rounded-xl border border-stone-300 bg-white pe-10 ps-4 text-base text-ink focus:border-teal-500 focus:outline-none" />
        <span className="pointer-events-none absolute inset-y-0 end-4 grid place-items-center font-bold text-stone-600">{unit}</span>
      </span>
    </label>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 md:p-8">
        <h2 className="font-kufi text-2xl font-bold text-teal-900">{t("zakat.s1")}</h2>
        <p className="mt-1 text-sm text-stone-600">{t("zakat.s1d")}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {field("goldPrice", t("zakat.goldPrice"), symbol)}
          {field("silverPrice", t("zakat.silverPrice"), symbol)}
        </div>
        <fieldset className="mt-4">
          <legend className="mb-2 text-sm font-semibold text-stone-600">{t("zakat.basis")}</legend>
          <div className="inline-grid grid-cols-2 gap-1 rounded-2xl bg-stone-100 p-1">
            {(["gold", "silver"] as const).map((b) => (
              <button
                key={b}
                type="button"
                aria-pressed={basis === b}
                onClick={() => setBasis(b)}
                className={`min-h-10 rounded-xl px-3 py-1.5 text-sm font-semibold leading-snug sm:px-5 ${basis === b ? "bg-teal-900 text-white" : "text-teal-900"}`}
              >
                {b === "gold" ? t("zakat.gold") : t("zakat.silver")}
              </button>
            ))}
          </div>
        </fieldset>
        <hr className="my-8 border-stone-200" />
        <h2 className="font-kufi text-2xl font-bold text-teal-900">{t("zakat.s2")}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">{FIELDS.map((f) => field(f.k, t(`zakat.${f.k}`), f.unit === "g" ? t("zakat.g") : symbol))}</div>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="relative overflow-hidden rounded-2xl bg-teal-900 p-6 text-white md:p-8">
          <div className="pattern-khatam absolute inset-0 opacity-15" />
          <div className="relative">
            <p className="text-sm font-bold text-accent-300">{t("zakat.due")}</p>
            <p className="num mt-2 text-6xl font-bold" aria-live="polite" dir="ltr">
              {M(r.due)}
            </p>
            <dl className="mt-6 grid gap-3 border-t border-white/15 pt-5 text-sm">
              <div className="flex justify-between">
                <dt className="text-teal-200">{t("zakat.assets")}</dt>
                <dd className="num font-bold">{M(r.assets)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-teal-200">{t("zakat.net")}</dt>
                <dd className="num font-bold">{M(r.net)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-teal-200">{t("zakat.nisab")}</dt>
                <dd className="num font-bold">{r.nisab ? M(r.nisab) : "—"}</dd>
              </div>
            </dl>
            <p className="mt-5 rounded-xl bg-white/10 p-3 text-sm leading-7 text-teal-50">
              {priceMissing ? t("zakat.needPrice") : r.net >= r.nisab ? t("zakat.reached") : t("zakat.notReached")}
            </p>
            <button
              type="button"
              disabled={!r.due}
              onClick={() => window.dispatchEvent(new CustomEvent(ZAKAT_AMOUNT_EVENT, { detail: r.due }))}
              className={`mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-lg text-lg font-bold ${r.due ? "bg-accent-500 text-white hover:bg-accent-600" : "cursor-not-allowed bg-white/10 text-white/50"}`}
            >
              {t("prog.z.useAmount")}
              {r.due ? <span className="num">· {M(r.due)}</span> : null} <IconArrow size={20} />
            </button>
          </div>
        </div>
        <p className="mt-4 text-sm leading-7 text-stone-600">{t("zakat.note")}</p>
      </aside>
    </div>
  );
}
