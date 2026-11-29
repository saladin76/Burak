"use client";

import { useState } from "react";
import { contact } from "@/lib/data";
import { useI18n } from "@/lib/lang-context";
import { u } from "@/lib/ui14";
import { IconCheck } from "./Icons";

type Labels = { msgTitle: string; name: string; email: string; msg: string; send: string };

/** نموذج التواصل: تحقق في الواجهة + رسالة نجاح + بريد جاهز (لحين ربط خادم البريد) */
export default function ContactForm({ C }: { C: Labels }) {
  const { lang } = useI18n();
  const [v, setV] = useState({ name: "", email: "", subject: "", msg: "" });
  const [err, setErr] = useState<Record<string, boolean>>({});
  const [sent, setSent] = useState(false);
  const input = "h-12 rounded-xl border bg-stone-50 px-4 text-base text-ink";
  const bad = (k: string) => (err[k] ? "border-red-500 ring-2 ring-red-500/15" : "border-stone-300");
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email);

  if (sent)
    return (
      <div role="status" className="rounded-2xl border border-teal-500/30 bg-teal-50 p-8 text-center md:p-12">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-teal-700 text-white"><IconCheck size={30} /></span>
        <h2 className="mt-5 font-kufi text-3xl font-bold text-teal-900">{u("sentT", lang)}</h2>
        <p className="mx-auto mt-3 max-w-xl leading-8 text-muted">{u("sentD", lang)}</p>
        <button type="button" onClick={() => { setSent(false); setV({ name: "", email: "", subject: "", msg: "" }); }} className="mt-6 font-bold text-teal-700 hover:underline">
          {u("another", lang)}
        </button>
      </div>
    );

  return (
    <form
      noValidate
      className="rounded-2xl border border-stone-200 bg-white p-6 md:p-10"
      aria-label={C.msgTitle}
      onSubmit={(e) => {
        e.preventDefault();
        const er = { name: !v.name.trim(), email: !emailOk, msg: v.msg.trim().length < 5 };
        setErr(er);
        if (Object.values(er).some(Boolean)) {
          (e.currentTarget.querySelector(`[name=${Object.keys(er).find((k) => er[k as keyof typeof er])}]`) as HTMLElement | null)?.focus();
          return;
        }
        const body = `${v.msg}\n\n— ${v.name} <${v.email}>`;
        window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(v.subject || C.msgTitle)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      <h2 className="font-kufi text-3xl font-bold text-teal-900">{C.msgTitle}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {([
          ["name", C.name, "text", true],
          ["email", C.email, "email", true],
          ["subject", u("subject", lang), "text", false],
        ] as const).map(([k, label, type, req]) => (
          <label key={k} className={`grid gap-1.5 text-sm font-semibold text-muted ${k === "subject" ? "md:col-span-2" : ""}`}>
            <span>{label}{req && <span className="text-red-600"> *</span>}</span>
            <input
              name={k}
              type={type}
              autoComplete={k === "subject" ? "off" : k}
              aria-invalid={err[k] || undefined}
              value={v[k]}
              onChange={(e) => setV({ ...v, [k]: e.target.value })}
              className={`${input} ${bad(k)}`}
            />
            {err[k] && <span className="text-xs text-red-600">{u("required", lang)}</span>}
          </label>
        ))}
        <label className="grid gap-1.5 text-sm font-semibold text-muted md:col-span-2">
          <span>{C.msg}<span className="text-red-600"> *</span></span>
          <textarea name="msg" rows={5} aria-invalid={err.msg || undefined} value={v.msg} onChange={(e) => setV({ ...v, msg: e.target.value })} className={`rounded-xl border bg-stone-50 p-4 text-base text-ink ${bad("msg")}`} />
          {err.msg && <span className="text-xs text-red-600">{u("required", lang)}</span>}
        </label>
      </div>
      <button type="submit" className="mt-6 h-12 rounded-lg bg-accent-500 px-8 font-bold text-white hover:bg-accent-600">{C.send}</button>
    </form>
  );
}
