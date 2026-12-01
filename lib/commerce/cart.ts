import type { Product } from './types';

export const MAX_QUANTITY = 20;

/** Only the choice is stored. Titles and prices are always read from the current catalog. */
export interface CartItem {
  readonly handle: string;
  readonly colour: string;
  readonly size: string;
  readonly quantity: number;
}

export interface CartLine extends CartItem {
  readonly title: string;
  readonly image: string;
  readonly unitPrice: number;
  readonly total: number;
}

export type CartKey = Pick<CartItem, 'handle' | 'colour' | 'size'>;

export function sameItem(a: CartKey, b: CartKey): boolean {
  return a.handle === b.handle && a.colour === b.colour && a.size === b.size;
}

const clamp = (quantity: number): number => Math.min(Math.max(Math.trunc(quantity), 0), MAX_QUANTITY);

export function addItem(items: readonly CartItem[], added: CartItem): CartItem[] {
  const existing = items.find((item) => sameItem(item, added));
  if (!existing) return clamp(added.quantity) > 0 ? [...items, { ...added, quantity: clamp(added.quantity) }] : [...items];
  return setQuantity(items, added, existing.quantity + added.quantity);
}

/** A quantity of zero removes the line. */
export function setQuantity(items: readonly CartItem[], key: CartKey, quantity: number): CartItem[] {
  const next = clamp(quantity);
  return items.flatMap((item) => {
    if (!sameItem(item, key)) return [item];
    return next === 0 ? [] : [{ ...item, quantity: next }];
  });
}

/** Joins stored items with the catalog, dropping anything that can no longer be bought. */
export function toLines(items: readonly CartItem[], products: readonly Product[]): CartLine[] {
  return items.flatMap((item) => {
    const product = products.find((p) => p.handle === item.handle);
    const colour = product?.colours.find((c) => c.name === item.colour);
    if (!product || !colour || product.soldOut || !product.sizes.includes(item.size)) return [];
    return [
      {
        ...item,
        title: product.title,
        image: colour.images[0] ?? '',
        unitPrice: product.price,
        total: product.price * item.quantity,
      },
    ];
  });
}

export const subtotal = (lines: readonly CartLine[]): number => lines.reduce((sum, line) => sum + line.total, 0);
export const itemCount = (lines: readonly CartLine[]): number => lines.reduce((sum, line) => sum + line.quantity, 0);

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) return false;
  const { handle, colour, size, quantity } = value as Record<string, unknown>;
  return (
    typeof handle === 'string' &&
    typeof colour === 'string' &&
    typeof size === 'string' &&
    typeof quantity === 'number' &&
    Number.isInteger(quantity) &&
    quantity > 0 &&
    quantity <= MAX_QUANTITY
  );
}

/** Reads saved cart text. Anything malformed is ignored. */
export function parseCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    return Array.isArray(data) ? data.filter(isCartItem) : [];
  } catch {
    return [];
  }
}
