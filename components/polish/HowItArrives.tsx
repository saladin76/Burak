import { u } from "@/lib/ui14";
import type { Lang } from "@/lib/i18n";

/** «كيف يصل تبرعك؟» — ثلاث خطوات في صفحة المشروع */
export default function HowItArrives({ lang }: { lang: Lang }) {
  const steps = (["how1", "how2", "how3"] as const).map((k) => u(k, lang));
  return (
    <section className="rounded-2xl bg-[#dff1f7] p-6 md:p-8">
      <h2 className="font-kufi text-2xl font-bold text-teal-900">{u("howT", lang)}</h2>
      <ol className="mt-5 grid gap-3 sm:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s} className="relative rounded-xl bg-white p-4">
            <span className="num font-kufi text-2xl font-extrabold text-accent-500">0{i + 1}</span>
            <p className="mt-1 text-[15px] font-semibold leading-7 text-teal-900">{s}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
