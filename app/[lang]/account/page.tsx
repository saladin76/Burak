import PageHero from "@/components/PageHero";
import AccountView from "@/components/AccountView";
import { pageLang, type LangParams } from "@/lib/page";
import { isLang } from "@/lib/i18n";
import { u } from "@/lib/ui14";

export async function generateMetadata({ params }: LangParams) {
  const { lang } = await params;
  return { title: u("accT", isLang(lang) ? lang : "ar"), robots: { index: false } };
}

export default async function Account({ params }: LangParams) {
  const { lang } = await pageLang(params);
  return (
    <>
      <PageHero lang={lang} title={u("accT", lang)} kicker={u("login", lang)}>{u("accLead", lang)}</PageHero>
      <section className="mx-auto max-w-5xl px-5 pt-10"><AccountView /></section>
    </>
  );
}
