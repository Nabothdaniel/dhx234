import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetail, ProductGrid, SectionHeading } from '@dhx/ui';
import { PRODUCTS } from '@/content/catalog';
import { collectionHref } from '@/content/navigation';

interface Props {
  params: Promise<{ handle: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => PRODUCTS.map(({ handle }) => ({ handle }));

const find = async (params: Props['params']) => {
  const { handle } = await params;
  return PRODUCTS.find((p) => p.handle === handle) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await find(params);
  return { title: product.title, description: product.description };
}

export default async function ProductPage({ params }: Props) {
  const product = await find(params);
  const related = PRODUCTS.filter(
    (other) => other.handle !== product.handle && other.collections.some((c) => product.collections.includes(c)),
  ).slice(0, 4);

  return (
    <>
      <ProductDetail key={product.handle} product={product} />
      {related.length > 0 && (
        <>
          <SectionHeading title="You may also like" link={{ label: 'See all', href: collectionHref('all') }} />
          <ProductGrid products={related} />
        </>
      )}
    </>
  );
}
