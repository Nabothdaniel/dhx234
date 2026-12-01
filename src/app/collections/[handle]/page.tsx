import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { inCollection } from '@dhx/commerce';
import { CollectionView } from '@dhx/ui';
import { PRODUCTS } from '@/content/catalog';
import { ALL_COLLECTIONS, COLLECTION_LINKS, collectionHref } from '@/content/navigation';

interface Props {
  params: Promise<{ handle: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => ALL_COLLECTIONS.map(({ handle }) => ({ handle }));

const find = async (params: Props['params']) => {
  const { handle } = await params;
  return ALL_COLLECTIONS.find((c) => c.handle === handle) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const collection = await find(params);
  return { title: collection.title, description: collection.tagline };
}

export default async function CollectionPage({ params }: Props) {
  const { handle, title, tagline } = await find(params);
  return (
    <CollectionView
      key={handle}
      title={title}
      tagline={tagline}
      products={inCollection(PRODUCTS, handle)}
      tabs={COLLECTION_LINKS}
      activeHref={collectionHref(handle)}
    />
  );
}
