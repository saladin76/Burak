import CheckoutSteps from "@/components/polish/CheckoutSteps";
import PageHero from "@/components/PageHero";
import ThankYou from "@/components/ThankYou";
import { metaTitle, pageLang, type LangParams } from "@/lib/page";

export const generateMetadata = ({ params }: LangParams) => metaTitle(params, (t) => t.thanks.title, "/thank-you");

export default async function ThankYouPage({ params }: LangParams) {
  const { lang, t } = await pageLang(params);
  return (
    <>
      <PageHero lang={lang} title={t.thanks.kicker} />
      <div className="pt-10"><CheckoutSteps step={4} /></div>
      <section className="px-5 pt-0"><ThankYou /></section>
    </>
  );
}
