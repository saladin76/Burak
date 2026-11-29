import CheckoutSteps from "@/components/polish/CheckoutSteps";
import PageHero from "@/components/PageHero";
import Checkout from "@/components/Checkout";
import { metaTitle, pageLang, type LangParams } from "@/lib/page";

export const generateMetadata = ({ params }: LangParams) => metaTitle(params, (t) => t.checkout.title, "/checkout");

export default async function CheckoutPage({ params }: LangParams) {
  const { lang, t } = await pageLang(params);
  return (
    <>
      <PageHero lang={lang} title={t.checkout.title} kicker={t.checkout.kicker} crumbs={[{ href: "/cart", label: t.cart.title }]} />
      <div className="pt-10"><CheckoutSteps step={2} /></div>
      <section className="mx-auto max-w-7xl px-5 pt-0"><Checkout /></section>
    </>
  );
}
