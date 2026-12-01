import { ALL_HANDLE, type Collection } from '@dhx/commerce';
import type { LinkItem } from '@dhx/ui';
import { COLLECTIONS } from './catalog';

export const SHOP_ALL: Collection = { handle: ALL_HANDLE, title: 'Shop All', tagline: 'Everything in the wardrobe.' };
export const ALL_COLLECTIONS: readonly Collection[] = [SHOP_ALL, ...COLLECTIONS];

export const collectionHref = (handle: string): string => `/collections/${handle}/`;

export const COLLECTION_LINKS: readonly LinkItem[] = ALL_COLLECTIONS.map((c) => ({
  label: c.title,
  href: collectionHref(c.handle),
}));

export const SEARCH_HREF = '/search/';
