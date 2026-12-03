/** FAQ accordion from the approved design (`components/Faq.tsx`). Rows come from the dashboard FAQs. */
export default function Faq({ title, items }: { title: string; items: readonly { id?: string; q: string; a: string }[] }) {
  if (!items.length) return null;
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <h2 className="text-center font-kufi text-3xl font-extrabold text-teal-900">{title}</h2>
      <div className="mt-8 grid gap-3">
        {items.map((x) => (
          <details key={x.id ?? x.q} className="group rounded-xl border border-stone-200 bg-white p-5 open:border-teal-400">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-teal-900">
              {x.q}
              <span
                className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-stone-100 text-teal-600 transition group-open:rotate-45 group-open:bg-teal-500 group-open:text-white"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="mt-3 whitespace-pre-line leading-8 text-stone-600">{x.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
