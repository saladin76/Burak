import Link from "next/link";
import PageHero from "@/components/PageHero";
import VideoCard from "@/components/VideoCard";
import { GivingWaves, Khatam} from "@/components/Motifs";
import { IconArrow } from "@/components/Icons";
import { introVideo, stats } from "@/lib/data";
import { fmt, tx } from "@/lib/i18n";
import { metaTitle, pageLang, type LangParams } from "@/lib/page";
import { u, type UKey } from "@/lib/ui14";

export const generateMetadata = ({ params }: LangParams) => metaTitle(params, (t) => t.about.title, "/about", (t) => t.about.lead);

export default async function About({ params }: LangParams) {
  const { lang, t, h } = await pageLang(params);
  const A = t.about;
  const U = (k: UKey) => u(k, lang);
  const tabs: [string, UKey][] = [["about", "aboutUs"], ["vision", "visionMission"], ["goals", "goals"], ["president", "presMsg"], ["board", "board"]];
  return (
    <>
      <PageHero lang={lang} title={U("corporate")} kicker={t.meta.org}>{A.lead}</PageHero>

      {/* تبويبات «المؤسسة» */}
      <nav aria-label={U("corporate")} className="sticky top-[73px] z-30 border-b border-stone-200 bg-stone-50/95 backdrop-blur md:top-[81px]">
        <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 py-2 [scrollbar-width:none]">
          {tabs.map(([id, k]) => (
            <li key={id}>
              <a href={`#${id}`} className="block whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-semibold text-muted hover:bg-teal-100 hover:text-teal-900">{U(k)}</a>
            </li>
          ))}
          <li><Link href={h("/reports")} className="block whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-semibold text-muted hover:bg-teal-100 hover:text-teal-900">{U("reports")}</Link></li>
        </ul>
      </nav>

      <section id="about" className="mx-auto grid max-w-7xl scroll-mt-40 gap-12 px-5 pt-14 lg:grid-cols-[1.2fr_1fr]">
        <div className="text-lg leading-9 text-ink/85">
          <p>{A.p1}</p>
          <h2 className="mt-10 font-kufi text-3xl font-bold text-teal-900">{A.startTitle}</h2>
          <p className="mt-4">{A.start}</p>
          <p className="mt-6 font-kufi text-2xl text-accent-600">{t.common.slogan}</p>
        </div>
        <div className="grid content-start gap-4">
          <p className="font-kufi text-xl font-bold text-teal-900">{A.film}</p>
          <VideoCard id={introVideo} title="Burak Derneği Tanıtım Videosu" big />
          <div className="grid grid-cols-3 gap-3">
            {stats.lifetime.map((s) => (
              <div key={s.value} className="rounded-2xl border border-stone-200 bg-white p-4 text-center">
                <p className="num text-xl font-bold text-teal-900" dir="ltr">{s.value}</p>
                <p className="mt-1 text-xs text-muted">{tx(s.label, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="vision" className="mx-auto grid max-w-7xl scroll-mt-40 gap-6 px-5 pt-20 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-3xl bg-teal-900 p-8 text-white md:p-12">
          <div className="pattern-khatam absolute inset-0 opacity-15" />
          <GivingWaves className="pointer-events-none absolute -bottom-8 end-[-30px] h-72 w-auto" opacity={0.2} rings={7} palette={["#c5e5f1", "#8acbda", "#64b6d0"]} />
          <div className="relative">
            <p className="brand-tag !bg-white/15 ring-1 ring-white/20">{U("vision")}</p>
            <p className="mt-5 font-kufi text-xl leading-[1.9] md:text-2xl">{A.vision}</p>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white p-8 md:p-12">
          <GivingWaves className="pointer-events-none absolute -bottom-8 end-[-30px] h-72 w-auto" opacity={0.12} rings={7} palette={["#007da5", "#3aafc9", "#64b6d0"]} />
          <div className="relative">
            <p className="brand-tag">{U("mission")}</p>
            <p className="mt-5 font-kufi text-xl leading-[1.9] text-teal-900 md:text-2xl">{U("missionText")}</p>
          </div>
        </div>
      </section>

      <section id="goals" className="mx-auto max-w-7xl scroll-mt-40 px-5 pt-20">
        <h2 className="mb-6 font-kufi text-3xl font-bold text-teal-900 md:text-4xl">{A.goalsT}</h2>
        <ol className="grid gap-4 md:grid-cols-2">
          {A.goals.map((g, i) => (
            <li key={i} className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-6">
              <span className="num grid h-12 w-12 shrink-0 place-items-center rounded-b-md rounded-t-full bg-accent-100 text-xl font-bold text-accent-700">{i + 1}</span>
              <p className="leading-8">{g}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-stone-200 bg-white p-6">
          <p className="flex items-center gap-3 text-lg">
            <Khatam className="h-6 w-6" color="#3aafc9" />
            {A.thisYear.replace("{p}", String(stats.annual[0].value)).replace("{b}", fmt(stats.annual[1].value))}
          </p>
          <Link href={h("/projects")} className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent-500 px-6 py-2.5 text-center leading-snug font-bold text-white hover:bg-accent-600">
            {A.contribute} <IconArrow size={18} />
          </Link>
        </div>
      </section>

      {/* كلمة الرئيس */}
      <section id="president" className="mx-auto max-w-7xl scroll-mt-40 px-5 pt-20">
        <div className="relative grid items-center gap-10 overflow-hidden rounded-3xl bg-accent-700 p-8 text-white md:grid-cols-[300px_1fr] md:p-14">
          <div className="pattern-khatam pointer-events-none absolute inset-0 opacity-10" />
          <figure className="relative mx-auto w-full max-w-[300px]">
            {/* صورة مؤقتة — تُستبدل بصورة الأستاذ آدم: public/brand/president.jpg */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[150px] rounded-b-2xl bg-gradient-to-b from-teal-500 to-teal-900 ring-4 ring-white/20">
              <GivingWaves className="absolute -bottom-6 left-1/2 h-56 -translate-x-1/2" opacity={0.35} rings={6} palette={["#c5e5f1", "#8acbda", "#64b6d0"]} />
              <svg viewBox="0 0 120 150" className="absolute inset-x-0 bottom-0 mx-auto h-[78%] text-white/85" aria-hidden="true">
                <circle cx="60" cy="48" r="26" fill="currentColor" />
                <path d="M8 150c0-34 23-58 52-58s52 24 52 58Z" fill="currentColor" />
              </svg>
            </div>
            <figcaption className="mt-4 text-center">
              <p className="font-kufi text-2xl font-bold">{U("presName")}</p>
              <p className="text-sm text-accent-100">{U("presRole")}</p>
            </figcaption>
          </figure>
          <div className="relative">
            <p className="brand-tag !bg-white/15 ring-1 ring-white/20">{U("presMsg")}</p>
            <svg viewBox="0 0 48 36" className="mt-6 h-10 w-12 text-accent-300" fill="currentColor" aria-hidden="true"><path d="M0 36V20C0 8 7 1 19 0v7c-6 1-9 5-9 11h9v18Zm29 0V20c0-12 7-19 19-20v7c-6 1-9 5-9 11h9v18Z" /></svg>
            <blockquote className="mt-4 font-kufi text-xl leading-[2] md:text-2xl">{U("presText")}</blockquote>
            <p className="mt-6 font-kufi text-xl text-accent-100">{t.common.slogan}</p>
          </div>
        </div>
      </section>

      {/* الهيكل الإداري */}
      <section id="board" className="mx-auto max-w-7xl scroll-mt-40 px-5 pt-20">
        <h2 className="font-kufi text-3xl font-bold text-teal-900 md:text-4xl">{U("board")}</h2>
        <p className="mt-3 max-w-3xl leading-8 text-muted">{U("boardNote")}</p>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {(["assembly", "board", "audit"] as UKey[]).map((k, i) => (
            <li key={k} className="relative rounded-2xl border border-stone-200 bg-white p-6 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-b-lg rounded-t-full bg-teal-100 font-kufi text-xl font-bold text-teal-700">{i + 1}</span>
              <p className="mt-4 font-kufi text-xl font-bold text-teal-900">{U(k)}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
