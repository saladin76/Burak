"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { track } from "@vercel/analytics";
import { useContactAuthDraft } from "@/hooks/useContactAuthDraft";
import { miaPath } from "@/lib/minbar/routes";
import { SITE_COLORS as C } from "@/lib/site-config";
import { IconArrow, IconCheck } from "./Icons";
import { GivingRings, Khatam } from "./Motifs";

type V = {
  firstName: string; lastName: string; email: string; phone: string; country: string; city: string; birthYear: string;
  langs: number[]; areas: string[]; skills: string;
  days: number; hours: number; mode: number; start: string; exp: string; heard: number;
  privacy: boolean; contact: boolean;
};
type TextKey = "firstName" | "lastName" | "email" | "phone" | "country" | "city" | "birthYear";

const empty: V = {
  firstName: "", lastName: "", email: "", phone: "", country: "", city: "", birthYear: "",
  langs: [], areas: [], skills: "", days: 2, hours: 0, mode: 2, start: "", exp: "", heard: 0, privacy: false, contact: true,
};
const KEY = "burak-volunteer-draft";
const STEPS = 4;
const HEAD_RINGS = [C.waves[1], C.waves[3], C.waves[4], C.waves[5], C.waves[6], C.white];

const inputCls = (bad?: string) =>
  `h-12 w-full rounded-xl border bg-stone-50 px-4 text-base text-ink focus:bg-white focus:outline-none focus:ring-4 focus:ring-teal-500/10 ${bad ? "border-red-400" : "border-stone-300 focus:border-teal-500"}`;

function Chips({ opts, val, on }: { opts: string[]; val: number; on: (i: number) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {opts.map((o, i) => (
        <button
          type="button"
          key={o}
          aria-pressed={val === i}
          onClick={() => on(i)}
          className={`h-11 rounded-xl border px-4 text-[15px] font-semibold transition ${val === i ? "border-teal-900 bg-teal-900 text-white" : "border-stone-300 bg-white text-teal-900 hover:border-teal-500"}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function Row({ k, val, onEdit, editLabel }: { k: string; val: string; onEdit: () => void; editLabel: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-stone-100 py-3">
      <span className="text-sm text-stone-600">{k}</span>
      <span className="flex items-center gap-3 text-end font-semibold text-teal-900">
        {val || "—"}
        <button type="button" onClick={onEdit} className="text-xs font-bold text-teal-500 hover:underline">
          {editLabel}
        </button>
      </span>
    </div>
  );
}

/**
 * The multi-step volunteer application (design `components/VolunteerForm.tsx`):
 * about you, areas, time and experience, review. Validated per step, with a
 * draft kept on the device.
 *
 * It is sent where the previous volunteer form sent it: `POST /api/messages`
 * under the `VOLUNTEERING` subject, to the dashboard inbox. The inbox has a
 * phone column and a body, so every other answer is written into the body as
 * labelled lines in the applicant's language. The API needs a signed-in
 * sender, as before: the draft survives the sign-in round trip.
 */
export default function VolunteerForm() {
  const locale = useLocale();
  const t = useTranslations("BrandVolunteer");
  const list = (k: string) => t.raw(k) as string[];
  const areas = t.raw("areas") as { k: string; t: string; d: string }[];
  const sep = locale === "ar" ? "، " : ", ";

  const [v, setV] = useState<V>(empty);
  const [step, setStep] = useState(0);
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState("");
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const r = localStorage.getItem(KEY);
      /* Restored after hydration: the server never sees the device draft. */
      if (r) setV({ ...empty, ...JSON.parse(r) });
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(v));
    } catch {}
  }, [v]);

  const requireAuth = useContactAuthDraft((draft) => {
    if (draft.v && typeof draft.v === "object") setV({ ...empty, ...(draft.v as Partial<V>) });
    if (typeof draft.step === "number") setStep(draft.step);
  }, "volunteer");

  const set = <K extends keyof V>(k: K, val: V[K]) => {
    setV((s) => ({ ...s, [k]: val }));
    setErr((e) => ({ ...e, [k]: "" }));
  };
  const toggleLang = (i: number) => set("langs", v.langs.includes(i) ? v.langs.filter((y) => y !== i) : [...v.langs, i]);
  const toggleArea = (k: string) => set("areas", v.areas.includes(k) ? v.areas.filter((y) => y !== k) : [...v.areas, k]);

  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 0) {
      (["firstName", "lastName", "email", "phone", "city"] as const).forEach((k) => {
        if (!v[k].trim()) e[k] = t("required");
      });
      if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = t("invalidEmail");
    }
    if (s === 1 && !v.areas.length) e.areas = t("chooseOne");
    if (s === 3 && !v.privacy) e.privacy = t("mustConsent");
    setErr(e);
    return !Object.keys(e).length;
  };
  const go = (n: number) => {
    setStep(n);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const next = () => {
    if (validate(step)) go(step + 1);
  };

  const langsOpts = list("langsOpts");
  const daysOpts = list("daysOpts");
  const hoursOpts = list("hoursOpts");
  const modeOpts = list("modeOpts");
  const heardOpts = list("heardOpts");
  const areaTitles = areas.filter((a) => v.areas.includes(a.k)).map((a) => a.t).join(sep);
  const langTitles = v.langs.map((i) => langsOpts[i]).filter(Boolean).join(sep);

  const submit = async () => {
    if (sending) return;
    if (!requireAuth({ v, step: 3 })) return;
    setSending(true);
    setFailed(false);
    const name = `${v.firstName.trim()} ${v.lastName.trim()}`.trim();
    const lines = [
      `${t("firstName")} / ${t("lastName")}: ${name}`,
      `${t("email")}: ${v.email.trim()}`,
      `${t("phone")}: ${v.phone.trim()}`,
      `${t("city")}: ${[v.city.trim(), v.country.trim()].filter(Boolean).join(sep)}`,
      v.birthYear.trim() ? `${t("birthYear")}: ${v.birthYear.trim()}` : null,
      langTitles ? `${t("langs")}: ${langTitles}` : null,
      `${t("areasT")}: ${areaTitles}`,
      v.skills.trim() ? `${t("skills")}: ${v.skills.trim()}` : null,
      `${t("days")}: ${daysOpts[v.days] ?? ""} · ${hoursOpts[v.hours] ?? ""}`,
      `${t("mode")}: ${modeOpts[v.mode] ?? ""}`,
      v.start ? `${t("start")}: ${v.start}` : null,
      `${t("heard")}: ${heardOpts[v.heard] ?? ""}`,
      v.exp.trim() ? `${t("exp")}:\n${v.exp.trim()}` : null,
      `✓ ${t("consentPrivacy")}`,
      v.contact ? `✓ ${t("consentContact")}` : null,
    ].filter(Boolean);

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: "VOLUNTEERING",
          body: lines.join("\n"),
          locale,
          guestName: name,
          guestEmail: v.email.trim(),
          contactPhone: v.phone.trim() || undefined,
        }),
      });
      if (!res.ok) throw new Error("send failed");
      const data = (await res.json().catch(() => ({}))) as { id?: string };
      try {
        localStorage.removeItem(KEY);
      } catch {}
      setDone(`VOL-${String(data.id ?? Date.now().toString(36)).slice(-6).toUpperCase()}`);
      try {
        track("volunteer_application_sent", { source: "brand_volunteer", locale });
      } catch {}
    } catch {
      /* Nothing was delivered, so the form keeps what was typed. */
      setFailed(true);
      try {
        track("volunteer_application_failed", { source: "brand_volunteer", locale });
      } catch {}
    } finally {
      setSending(false);
    }
  };

  const field = ({ k, label, type = "text", ltr = false, optional = false, ac }: { k: TextKey; label: string; type?: string; ltr?: boolean; optional?: boolean; ac?: string }) => (
    <label key={k} className="grid gap-1.5 text-sm font-semibold text-stone-600">
      <span>
        {label} {!optional && <span className="text-red-500">*</span>}
      </span>
      <input
        type={type}
        value={v[k]}
        autoComplete={ac}
        dir={ltr ? "ltr" : undefined}
        onChange={(e) => set(k, e.target.value)}
        aria-invalid={!!err[k]}
        className={inputCls(err[k])}
      />
      {err[k] && (
        <span className="text-xs text-red-600" role="alert">
          {err[k]}
        </span>
      )}
    </label>
  );

  if (done)
    return (
      <div className="relative overflow-hidden rounded-3xl bg-night p-10 text-center text-white md:p-16" role="status">
        <GivingRings className="pointer-events-none absolute -bottom-1/2 left-1/2 w-[120%] -translate-x-1/2" opacity={0.25} />
        <div className="relative">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-accent-500 text-white">
            <IconCheck size={40} />
          </span>
          <h2 className="mt-6 font-kufi text-4xl font-bold text-accent-300">{t("doneT")}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-9 text-teal-100">{t("doneD")}</p>
          <p className="mt-6 inline-flex rounded-full bg-white/10 px-5 py-2 text-sm">
            {t("doneRef")}:{" "}
            <b className="ms-2 font-mono text-accent-300" dir="ltr">
              {done}
            </b>
          </p>
          <ul className="mx-auto mt-8 grid max-w-xl gap-3 text-start">
            {list("doneNext").map((x) => (
              <li key={x} className="flex items-center gap-3">
                <Khatam className="h-5 w-5 shrink-0" color={C.waves[4]} /> {x}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={`${miaPath("projects", locale)}?region=quds`} className="inline-flex h-12 items-center gap-2 rounded-lg bg-accent-500 px-6 font-bold text-white">
              {t("cta")} <IconArrow size={18} />
            </Link>
            <button
              type="button"
              onClick={() => {
                setDone("");
                setV(empty);
                setStep(0);
              }}
              className="h-12 rounded-lg border border-white/25 px-6 font-semibold"
            >
              {t("newForm")}
            </button>
          </div>
        </div>
      </div>
    );

  return (
    <div ref={top} className="scroll-mt-28 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-[0_30px_80px_-50px_rgba(0,61,85,.5)]">
      <div className="relative overflow-hidden bg-teal-500 px-6 py-6 text-white md:px-10">
        <GivingRings className="pointer-events-none absolute -end-20 -top-24 w-80" opacity={0.35} palette={HEAD_RINGS} />
        <p className="relative text-sm font-semibold text-white">{t("stepOf", { n: step + 1, t: STEPS })}</p>
        <ol className="relative mt-3 grid grid-cols-4 gap-2">
          {list("steps").map((s, i) => (
            <li key={s}>
              <button type="button" disabled={i > step} onClick={() => i < step && go(i)} className="w-full text-start disabled:cursor-default">
                <span className={`block h-1.5 rounded-full ${i <= step ? "bg-white" : "bg-white/30"}`} />
                <span className={`mt-2 flex items-center gap-1.5 text-sm font-bold ${i <= step ? "text-white" : "text-white/60"}`}>
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs ${i < step ? "bg-white text-teal-700" : i === step ? "bg-accent-400 text-night" : "bg-white/20"}`}>
                    {i < step ? <IconCheck size={14} /> : i + 1}
                  </span>
                  <span className="hidden sm:inline">{s}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (step < STEPS - 1) return next();
          if (!validate(STEPS - 1)) return;
          void submit();
        }}
        className="p-6 md:p-10"
        noValidate
      >
        {step === 0 && (
          <div className="rise grid gap-5 md:grid-cols-2">
            {field({ k: "firstName", label: t("firstName"), ac: "given-name" })}
            {field({ k: "lastName", label: t("lastName"), ac: "family-name" })}
            {field({ k: "email", label: t("email"), type: "email", ltr: true, ac: "email" })}
            {field({ k: "phone", label: t("phone"), type: "tel", ltr: true, ac: "tel" })}
            {field({ k: "country", label: t("country"), optional: true, ac: "country-name" })}
            {field({ k: "city", label: t("city"), ac: "address-level2" })}
            {field({ k: "birthYear", label: t("birthYear"), type: "number", optional: true })}
            <fieldset className="grid gap-2 text-sm font-semibold text-stone-600 md:col-span-2">
              <legend className="mb-1.5">{t("langs")}</legend>
              <div className="flex flex-wrap gap-2">
                {langsOpts.map((o, i) => (
                  <button
                    type="button"
                    key={o}
                    aria-pressed={v.langs.includes(i)}
                    onClick={() => toggleLang(i)}
                    className={`flex h-11 items-center gap-2 rounded-xl border px-4 text-[15px] font-semibold ${v.langs.includes(i) ? "border-teal-500 bg-teal-50 text-teal-900" : "border-stone-300 text-teal-900 hover:border-teal-500"}`}
                  >
                    {v.langs.includes(i) && <IconCheck size={16} />} {o}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {step === 1 && (
          <div className="rise">
            <h3 className="font-kufi text-2xl font-bold text-teal-900">{t("areasT")}</h3>
            <p className="mt-1 text-stone-600">{t("areasD")}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="group" aria-label={t("areasT")}>
              {areas.map((a) => {
                const on = v.areas.includes(a.k);
                return (
                  <button
                    type="button"
                    key={a.k}
                    aria-pressed={on}
                    onClick={() => toggleArea(a.k)}
                    className={`relative rounded-2xl border p-4 text-start transition ${on ? "border-teal-500 bg-teal-50 ring-4 ring-teal-500/10" : "border-stone-200 hover:border-teal-500"}`}
                  >
                    <span className={`absolute end-3 top-3 grid h-6 w-6 place-items-center rounded-full border ${on ? "border-teal-500 bg-teal-500 text-white" : "border-stone-300"}`}>{on && <IconCheck size={14} />}</span>
                    <Khatam className="h-7 w-7" color={on ? C.action : C.tile} />
                    <span className="mt-2 block font-bold text-teal-900">{a.t}</span>
                    <span className="mt-1 block text-sm leading-6 text-stone-600">{a.d}</span>
                  </button>
                );
              })}
            </div>
            {err.areas && (
              <p className="mt-3 text-sm text-red-600" role="alert">
                {err.areas}
              </p>
            )}
            <label className="mt-6 grid gap-1.5 text-sm font-semibold text-stone-600">
              {t("skills")}
              <input value={v.skills} onChange={(e) => set("skills", e.target.value)} placeholder={t("skillsPh")} className={inputCls()} />
            </label>
          </div>
        )}

        {step === 2 && (
          <div className="rise grid gap-6">
            <div className="grid gap-2">
              <p className="text-sm font-semibold text-stone-600">{t("days")}</p>
              <Chips opts={daysOpts} val={v.days} on={(i) => set("days", i)} />
            </div>
            <div className="grid gap-2">
              <p className="text-sm font-semibold text-stone-600">{t("hours")}</p>
              <Chips opts={hoursOpts} val={v.hours} on={(i) => set("hours", i)} />
            </div>
            <div className="grid gap-2">
              <p className="text-sm font-semibold text-stone-600">{t("mode")}</p>
              <Chips opts={modeOpts} val={v.mode} on={(i) => set("mode", i)} />
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-semibold text-stone-600">
                {t("start")}
                <input type="date" value={v.start} onChange={(e) => set("start", e.target.value)} className={inputCls()} />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold text-stone-600">
                {t("heard")}
                <select value={v.heard} onChange={(e) => set("heard", Number(e.target.value))} className={inputCls()}>
                  {heardOpts.map((o, i) => (
                    <option key={o} value={i}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label className="grid gap-1.5 text-sm font-semibold text-stone-600">
              {t("exp")}
              <textarea
                rows={4}
                value={v.exp}
                onChange={(e) => set("exp", e.target.value)}
                placeholder={t("expPh")}
                className="rounded-xl border border-stone-300 bg-stone-50 p-4 text-base text-ink focus:border-teal-500 focus:bg-white focus:outline-none"
              />
            </label>
          </div>
        )}

        {step === 3 && (
          <div className="rise">
            <h3 className="font-kufi text-2xl font-bold text-teal-900">{t("review")}</h3>
            <div className="mt-4 grid gap-x-10 md:grid-cols-2">
              <div>
                <Row k={`${t("firstName")} / ${t("lastName")}`} val={`${v.firstName} ${v.lastName}`.trim()} onEdit={() => go(0)} editLabel={t("edit")} />
                <Row k={t("email")} val={v.email} onEdit={() => go(0)} editLabel={t("edit")} />
                <Row k={t("phone")} val={v.phone} onEdit={() => go(0)} editLabel={t("edit")} />
                <Row k={t("city")} val={[v.city, v.country].filter(Boolean).join(sep)} onEdit={() => go(0)} editLabel={t("edit")} />
                <Row k={t("langs")} val={langTitles} onEdit={() => go(0)} editLabel={t("edit")} />
              </div>
              <div>
                <Row k={t("areasT")} val={areaTitles} onEdit={() => go(1)} editLabel={t("edit")} />
                <Row k={t("skills")} val={v.skills} onEdit={() => go(1)} editLabel={t("edit")} />
                <Row k={t("days")} val={`${daysOpts[v.days] ?? ""} · ${hoursOpts[v.hours] ?? ""}`} onEdit={() => go(2)} editLabel={t("edit")} />
                <Row k={t("mode")} val={modeOpts[v.mode] ?? ""} onEdit={() => go(2)} editLabel={t("edit")} />
                <Row k={t("start")} val={v.start} onEdit={() => go(2)} editLabel={t("edit")} />
              </div>
            </div>
            <div className="mt-6 grid gap-3 rounded-2xl bg-stone-100 p-5">
              <label className="flex items-start gap-3 text-[15px] text-teal-900">
                <input type="checkbox" checked={v.privacy} onChange={(e) => set("privacy", e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-teal-700" /> {t("consentPrivacy")}{" "}
                <span className="text-red-500">*</span>
              </label>
              <label className="flex items-start gap-3 text-[15px] text-teal-900">
                <input type="checkbox" checked={v.contact} onChange={(e) => set("contact", e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-teal-700" /> {t("consentContact")}
              </label>
              {err.privacy && (
                <p className="text-sm text-red-600" role="alert">
                  {err.privacy}
                </p>
              )}
            </div>
            {failed && (
              <p className="mt-4 text-sm font-semibold text-red-600" role="alert">
                {t("sendFailed")}
              </p>
            )}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-6">
          <p className="text-xs text-stone-600">✦ {t("draft")}</p>
          <div className="flex gap-2">
            {step > 0 && (
              <button type="button" onClick={() => go(step - 1)} className="h-12 rounded-lg border border-stone-300 px-6 font-semibold text-teal-900 hover:border-teal-500">
                {t("back")}
              </button>
            )}
            <button type="submit" disabled={sending} className="flex h-12 items-center gap-2 rounded-lg bg-accent-500 px-7 font-bold text-white hover:bg-accent-600 disabled:cursor-not-allowed disabled:opacity-70">
              {step < STEPS - 1 ? t("next") : sending ? t("sending") : t("submit")} <IconArrow size={18} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
