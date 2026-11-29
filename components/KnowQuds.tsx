import Link from "next/link";
import VideoCard from "./VideoCard";
import Reveal from "./Reveal";
import { GivingWaves, Khatam } from "./Motifs";
import { IconArrow, KindIcon } from "./Icons";
import { lhref, type Lang } from "@/lib/i18n";
import { u } from "@/lib/ui14";

/** قسم «تعرّف على القدس»: فيديو + إنفوغرافيك + نص قصير (بدل قسم المرئيات) */
// فيديو مؤقت عن القدس من قناة المؤسسة — يُستبدل بفيديو التعريف المعتمد
const QUDS_VIDEO = { id: "ntyY09gt9TI", title: "Kudüs: Kısıtlamalar Altındaki Hayatın Gerçekleri" };

export default function KnowQuds({ lang }: { lang: Lang }) {
  const U = (k: Parameters<typeof u>[0]) => u(k, lang);
  const facts: [string, Parameters<typeof u>[0]][] = [["144", "f1"], ["+200", "f2"], ["15", "f3"], ["1", "f4"]];
  return (
    <section className="relative mt-24 overflow-hidden bg-night py-20 text-white">
      <div className="pattern-khatam absolute inset-0 opacity-10" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/hero-aqsa-sm.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-[.12]" loading="lazy" />
      <GivingWaves className="pointer-events-none absolute -bottom-16 start-[-60px] h-96 w-auto" opacity={0.18} rings={8} palette={["#3aafc9", "#64b6d0", "#8acbda", "#aeddec"]} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1fr_1.15fr]">
        <Reveal>
          <p className="brand-tag mb-5 !bg-white/15 ring-1 ring-white/20"><Khatam className="h-4 w-4" color="#ffffff" /> {U("knowK")}</p>
          <h2 className="text-balance font-kufi text-3xl font-extrabold leading-tight md:text-[42px]">{U("knowT")}</h2>
          <p className="mt-5 text-lg leading-9 text-teal-100">{U("knowD")}</p>
          <ul className="mt-8 grid grid-cols-2 gap-3">
            {facts.map(([n, k]) => (
              <li key={k} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="num font-kufi text-3xl font-extrabold text-accent-300" dir="ltr">{n}</p>
                <p className="mt-1 text-sm text-teal-100">{U(k)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={lhref(lang, "/quds")} className="btn-shine flex min-h-12 items-center gap-2 rounded-lg bg-accent-500 px-6 py-2.5 font-bold text-white hover:bg-accent-600">
              {U("knowMore")} <IconArrow size={18} />
            </Link>
            <Link href={lhref(lang, "/quds#landmarks")} className="flex min-h-12 items-center gap-2 rounded-lg border-2 border-white/40 px-6 py-2.5 font-bold text-white hover:border-white hover:bg-white/10">
              <KindIcon kind="aqsa" size={18} /> {U("knowMap")}
            </Link>
          </div>
        </Reveal>
        <div className="[&_figure]:border-white/10 [&_figure]:bg-night-2 [&_figcaption]:text-white">
          <VideoCard id={QUDS_VIDEO.id} title={QUDS_VIDEO.title} big />
        </div>
      </div>
    </section>
  );
}
