import CheckoutSteps from "@/components/polish/CheckoutSteps";
import PageHero from "@/components/PageHero";
import CartView from "@/components/CartView";
import { metaTitle, pageLang, type LangParams } from "@/lib/page";

export const generateMetadata = ({ params }: LangParams) => metaTitle(params, (t) => t.cart.title, "/cart");

export default async function CartPage({ params }: LangParams) {
  const { lang, t } = await pageLang(params);
  return (
    <>
      <PageHero lang={lang} title={t.cart.title} kicker={t.cart.kicker} />
      <div className="pt-10"><CheckoutSteps step={1} /></div>
      <section className="mx-auto max-w-7xl px-5 pt-0"><CartView /></section>
    </>
  );
}
