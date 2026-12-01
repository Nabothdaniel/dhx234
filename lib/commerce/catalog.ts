import type { Product } from './types';

/** The collection handle that always lists every product. */
export const ALL_HANDLE = 'all';

export type Availability = 'any' | 'in-stock' | 'sold-out';
export type SortKey = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'title';

export interface Filters {
  readonly availability: Availability;
  readonly minPrice: number | null;
  readonly maxPrice: number | null;
}

export const NO_FILTERS: Filters = { availability: 'any', minPrice: null, maxPrice: null };

export const SORT_LABELS: Record<SortKey, string> = {
  featured: 'Featured',
  newest: 'Newest',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
  title: 'A to Z',
};

export function inCollection(products: readonly Product[], handle: string): Product[] {
  return products.filter((p) => handle === ALL_HANDLE || p.collections.includes(handle));
}

export function filterProducts(products: readonly Product[], filters: Filters): Product[] {
  const { availability, minPrice, maxPrice } = filters;
  return products.filter((p) => {
    if (availability === 'in-stock' && p.soldOut) return false;
    if (availability === 'sold-out' && !p.soldOut) return false;
    if (minPrice !== null && p.price < minPrice) return false;
    return maxPrice === null || p.price <= maxPrice;
  });
}

const COMPARE: Record<Exclude<SortKey, 'featured'>, (a: Product, b: Product) => number> = {
  newest: (a, b) => b.addedAt.localeCompare(a.addedAt),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  title: (a, b) => a.title.localeCompare(b.title),
};

/** "Featured" keeps catalog order. */
export function sortProducts(products: readonly Product[], key: SortKey): Product[] {
  return key === 'featured' ? [...products] : [...products].sort(COMPARE[key]);
}

/** Every word of the query must appear in the title, a collection handle or a colour name. */
export function searchProducts(products: readonly Product[], query: string): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return products.filter((p) => {
    const text = [p.title, ...p.collections, ...p.colours.map((c) => c.name)].join(' ').toLowerCase();
    return words.every((word) => text.includes(word));
  });
}
