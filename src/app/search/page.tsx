import type { Metadata } from 'next';
import { SearchView } from '@dhx/ui';
import { PRODUCTS } from '@/content/catalog';

export const metadata: Metadata = { title: 'Search' };

export default function SearchPage() {
  return <SearchView products={PRODUCTS} />;
}
