"use client";

import { useI18n } from "@/lib/lang-context";
import { u } from "@/lib/ui14";

/** شريط مراحل الإتمام: السلة ← بياناتك ← الدفع ← تم */
export default function CheckoutSteps({ step }: { step: 1 | 2 | 3 | 4 }) {
  const { lang } = useI18n();
  const steps = (["stCart", "stInfo", "stPay", "stDone"] as const).map((k) => u(k, lang));
  return (
    <div className="mx-auto mb-8 flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5">
      <ol className="flex items-center gap-1.5 sm:gap-3">
        {steps.map((s, i) => {
          const n = i + 1;
          const on = n === step;
          const done = n < step;
          return (
            <li key={s} className="flex items-center gap-1.5 sm:gap-3" aria-current={on ? "step" : undefined}>
              <span className={`flex items-center gap-2 text-sm font-bold ${on ? "text-teal-900" : done ? "text-teal-700" : "text-muted"}`}>
                <span className={`num grid h-7 w-7 place-items-center rounded-full text-xs transition ${on ? "bg-accent-500 text-white ring-4 ring-accent-500/15" : done ? "bg-teal-700 text-white" : "bg-stone-200 text-teal-900"}`}>
                  {done ? "✓" : n}
                </span>
                <span className={on ? "" : "hidden sm:inline"}>{s}</span>
              </span>
              {n < 4 && <span className={`h-px w-4 sm:w-8 ${done ? "bg-teal-700" : "bg-stone-300"}`} />}
            </li>
          );
        })}
      </ol>
      <span className="hidden items-center gap-1.5 text-xs font-semibold text-muted sm:flex">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
        {u("secure", lang)}
      </span>
    </div>
  );
}
