"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { miaPath } from "@/lib/minbar/routes";
import type { CartGiftDetails } from "@/lib/minbar/cart";
import { flyToCart } from "@/lib/minbar/cart-feedback";
import type { BrandProject } from "@/lib/minbar/brand-projects";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { useBrandGive } from "./useBrandGive";
import CertificatePreview from "./CertificatePreview";
import { IconArrow, IconBag, KindIcon } from "./Icons";

/** Design presets (USD), used when a campaign has no amounts of its own. */
const AMOUNTS = [25, 50, 100, 250];

/**
 * The Teachers' Day gift form from the design (`components/TeacherGift.tsx`):
 * the teacher's title and name, subject, the student's name and a message, an
 * education campaign, the amount, and a live certificate preview.
 *
 * The basket row is a gift without delivery (the certificate is issued in the
 * teacher's name and the donor passes it on): recipient = title + teacher, the
 * card's occasion is `teacher`, its signature the student and its headline the
 * subject, so the gift system stores and renders it without new fields.
 */
export default function TeacherGift({ projects }: { projects: BrandProject[] }) {
  const t = useTranslations("BrandTeach");
  const tBrand = useTranslations("Brand");
  const locale = useLocale();
  const router = useRouter();
  const { symbol } = useMinbarMoney();
  const titles = t.raw("tTitles") as string[];
  const [v, setV] = useState({ title: 0, teacher: "", subject: "", student: "", msg: "", id: projects[0]?.id ?? "" });
  const [added, setAdded] = useState(false);
  const proj = projects.find((p) => p.id === v.id) ?? projects[0];
  const give = useBrandGive(proj, { presets: AMOUNTS });
  const ok = Boolean(proj && v.teacher.trim() && v.student.trim() && give.given.usd > 0 && !give.belowMinimum());

  const commit = () => {
    if (!ok) return false;
    const gift: CartGiftDetails = {
      recipientName: `${titles[v.title] ?? ""} ${v.teacher.trim()}`.trim(),
      recipientPhone: "",
      recipientEmail: "",
      message: v.msg.trim(),
      channels: [],
      showAmount: false,
      card: { occasion: "teacher", theme: "ivory", accent: 0, font: "naskh", signature: v.student.trim(), anonymous: false, ...(v.subject.trim() ? { headline: v.subject.trim().slice(0, 40) } : {}) } as CartGiftDetails["card"],
    };
    return give.add("once", { gift });
  };

  const input = "h-12 w-full rounded-xl border border-stone-300 bg-stone-50 px-4 text-base text-ink focus:border-teal-500 focus:bg-white focus:outline-none";
  const label = "grid gap-1.5 text-sm font-semibold text-stone-600";
  const projectName = (proj?.title ?? "…").replace(/[«»]/g, "");

  return (
    <div className="grid gap-8 xl:grid-cols-[440px_1fr]">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (commit()) router.push(miaPath("checkout", locale));
        }}
        className="h-fit rounded-2xl border border-stone-200 bg-white p-6 md:p-8"
      >
        <h2 className="font-kufi text-2xl font-bold text-teal-900">{t("formT")}</h2>
        <div className="mt-5 grid gap-4">
          <div className="grid grid-cols-[120px_1fr] gap-3">
            <label className={label}>
              {t("tTitle")}
              <select value={v.title} onChange={(e) => setV({ ...v, title: Number(e.target.value) })} className={input}>
                {titles.map((x, i) => (
                  <option key={x} value={i}>
                    {x}
                  </option>
                ))}
              </select>
            </label>
            <label className={label}>
              {t("tName")} *
              <input required maxLength={100} value={v.teacher} onChange={(e) => setV({ ...v, teacher: e.target.value })} className={input} />
            </label>
          </div>
          <label className={label}>
            {t("tSubject")}
            <input maxLength={40} value={v.subject} onChange={(e) => setV({ ...v, subject: e.target.value })} className={input} />
          </label>
          <label className={label}>
            {t("student")} *
            <input required maxLength={60} value={v.student} onChange={(e) => setV({ ...v, student: e.target.value })} className={input} />
          </label>
          <label className={label}>
            {t("msg")}
            <textarea
              rows={2}
              maxLength={120}
              value={v.msg}
              onChange={(e) => setV({ ...v, msg: e.target.value })}
              placeholder={t("msgPh")}
              className="rounded-xl border border-stone-300 bg-stone-50 p-4 text-base text-ink focus:border-teal-500 focus:bg-white focus:outline-none"
            />
          </label>
          <fieldset>
            <legend className="mb-1.5 text-sm font-semibold text-stone-600">{t("project")}</legend>
            <div className="grid gap-2">
              {projects.map((p) => {
                const on = proj?.id === p.id;
                return (
                  <button
                    type="button"
                    key={p.id}
                    aria-pressed={on}
                    onClick={() => setV({ ...v, id: p.id })}
                    className={`flex items-center gap-3 rounded-xl border p-3 text-start ${on ? "border-teal-500 bg-teal-50 ring-4 ring-teal-500/10" : "border-stone-200 hover:border-teal-500"}`}
                  >
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${on ? "bg-teal-500 text-white" : "bg-teal-100 text-teal-700"}`}>
                      <KindIcon kind={p.kind ?? "education"} size={20} />
                    </span>
                    <span className="font-semibold text-teal-900">{p.title}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-1.5 text-sm font-semibold text-stone-600">{t("amount")}</legend>
            <div className="grid grid-cols-4 gap-2">
              {give.options.slice(0, 4).map((o, i) => (
                <button
                  type="button"
                  key={`${o.value}-${i}`}
                  aria-pressed={!give.custom && give.picked === i}
                  onClick={() => give.pick(i)}
                  className={`num h-12 min-w-0 truncate rounded-xl border px-1 text-lg font-bold ${!give.custom && give.picked === i ? "border-accent-500 bg-accent-100 text-accent-700" : "border-stone-300 text-teal-900"}`}
                >
                  <span dir="ltr">{o.label}</span>
                </button>
              ))}
            </div>
            <input inputMode="numeric" placeholder={`${symbol} …`} value={give.custom} onChange={(e) => give.type(e.target.value)} aria-label={t("amount")} className={`${input} mt-2`} />
          </fieldset>
        </div>
        <div className="mt-6 flex gap-2">
          <button
            type="submit"
            disabled={!ok}
            className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-accent-500 py-3 text-center text-lg font-bold leading-snug text-white hover:bg-accent-600 disabled:opacity-50"
          >
            {t("cta")}
            {give.label && (
              <>
                {" · "}
                <span className="num" dir="ltr">
                  {give.label}
                </span>
              </>
            )}{" "}
            <IconArrow size={20} />
          </button>
          <button
            type="button"
            disabled={!ok}
            aria-label={tBrand("cards.quickAdd")}
            title={tBrand("cards.quickAdd")}
            onClick={(e) => {
              const from = e.currentTarget.getBoundingClientRect();
              if (!commit()) return;
              flyToCart(from);
              setAdded(true);
              setV({ ...v, teacher: "", subject: "", msg: "" });
              setTimeout(() => setAdded(false), 2200);
            }}
            className={`grid h-14 w-14 place-items-center rounded-2xl border-2 ${added ? "border-olive bg-olive text-white" : "border-teal-900/15 text-teal-900"} disabled:opacity-40`}
          >
            <IconBag />
          </button>
        </div>
        <p className="mt-3 text-xs leading-6 text-stone-600">{added ? tBrand("cards.added") : t("others")}</p>
      </form>

      <div className="xl:sticky xl:top-28 xl:self-start">
        <p className="mb-3 font-kufi text-xl font-bold text-teal-900">{t("preview")}</p>
        <CertificatePreview
          locale={locale}
          variant="teacher"
          heading={t("cert")}
          occasion={t("occasion")}
          toLabel={t("certTo")}
          name={`${titles[v.title] ?? ""} ${v.teacher || "…"}`}
          body={t("certLine", { s: v.student || "…", p: projectName }) + (v.subject ? ` — ${v.subject}` : "")}
          msg={v.msg}
          dua={t("docs.dua")}
          refLabel={t("docs.ref")}
          dateLabel={t("docs.date")}
          sign={t("docs.sign")}
          verifyLabel={t("docs.verify")}
        />
      </div>
    </div>
  );
}
