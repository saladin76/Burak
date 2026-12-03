/** "How does your gift arrive?": three steps on the project page (design `components/polish/HowItArrives.tsx`). */
export default function HowItArrives({ title, steps }: { title: string; steps: readonly string[] }) {
  return (
    <section className="rounded-2xl bg-teal-100 p-6 md:p-8">
      <h2 className="font-kufi text-2xl font-bold text-teal-900">{title}</h2>
      <ol className="mt-5 grid gap-3 sm:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s} className="relative rounded-xl bg-white p-4">
            <span className="num font-kufi text-2xl font-extrabold text-teal-500">0{i + 1}</span>
            <p className="mt-1 text-[15px] font-semibold leading-7 text-teal-900">{s}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
