"use client";

import { useEffect, useRef, useState } from "react";

/** "One of forty": 40 cells fill in turn and one of them is the poor's due (2.5%). Design `components/polish/OneOfForty.tsx`. */
export default function OneOfForty({ title, rest, due }: { title: string; rest: string; due: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(40);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setN(0);
        timer = setInterval(() => setN((v) => (v >= 40 ? (clearInterval(timer), 40) : v + 1)), 35);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);
  return (
    <div ref={ref} className="rounded-3xl border border-stone-200 bg-white p-5 shadow-[0_24px_60px_-40px_rgba(0,61,85,.5)] md:p-6">
      <p className="font-kufi text-xl font-extrabold text-teal-900">{title}</p>
      <div className="mt-4 grid grid-cols-8 gap-1.5" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => {
          const special = i === 32;
          const lit = i < n;
          return (
            <span
              key={i}
              className={`aspect-square rounded-md transition duration-300 ${special ? (lit ? "bg-accent-500 shadow-[0_0_0_4px_rgba(58,175,201,.25)]" : "bg-stone-100") : lit ? "bg-teal-100" : "bg-stone-100"}`}
            />
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        <span className="flex items-center gap-1.5 text-stone-600">
          <span className="h-2.5 w-2.5 rounded-sm bg-teal-100" /> 39 {rest}
        </span>
        <span className="flex items-center gap-1.5 text-accent-700">
          <span className="h-2.5 w-2.5 rounded-sm bg-accent-500" /> 1 {due}
        </span>
      </div>
    </div>
  );
}
