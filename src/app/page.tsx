import { inCollection } from '@dhx/commerce';
import {
  CampaignSplit,
  Closing,
  DropList,
  HeroSlider,
  LookPair,
  Manifesto,
  ProductRail,
  ShopTheLook,
  Statement,
  Steps,
  Ticker,
} from '@dhx/ui';
import { COLLECTIONS, PRODUCTS } from '@/content/catalog';
import { HOME } from '@/content/home';
import { collectionHref } from '@/content/navigation';
import { SITE } from '@/content/site';

export default function HomePage() {
  const { hero, ticker, statement, manifesto, looks, rail, dropsTitle, dropCovers, shopTheLook, campaign, ordering, closing } =
    HOME;
  const [first, second] = dropsTitle;
  const drops = COLLECTIONS.map((c) => ({
    label: c.title,
    note: c.tagline,
    href: collectionHref(c.handle),
    image: dropCovers[c.handle] ?? SITE.logo.src,
  }));
  const pins = shopTheLook.pins.flatMap(({ handle, x, y }) => {
    const product = PRODUCTS.find((p) => p.handle === handle);
    return product ? [{ product, x, y }] : [];
  });

  return (
    <>
      <HeroSlider slides={hero.slides} seconds={hero.seconds} />
      <Ticker items={ticker} />
      <Statement {...statement} card={{ logo: SITE.logo.src, title: statement.cardTitle, link: statement.cardLink }} />
      <Manifesto {...manifesto} />
      <LookPair looks={looks} />
      <ProductRail
        title={rail.title}
        link={{ label: 'See all', href: collectionHref(rail.collection) }}
        products={inCollection(PRODUCTS, rail.collection)}
      />
      <DropList
        title={
          <>
            {first}
            <br />
            {second}
          </>
        }
        drops={drops}
      />
      <ShopTheLook title={shopTheLook.title} body={shopTheLook.body} image={shopTheLook.image} pins={pins} />
      <CampaignSplit {...campaign} />
      <Steps {...ordering} />
      <Closing {...closing} />
    </>
  );
}
