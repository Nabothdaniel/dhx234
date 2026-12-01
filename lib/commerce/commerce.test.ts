import { describe, expect, it } from 'vitest';
import {
  addItem,
  filterProducts,
  formatNaira,
  inCollection,
  itemCount,
  MAX_QUANTITY,
  NO_FILTERS,
  normalisePhone,
  orderMessage,
  parseCart,
  searchProducts,
  setQuantity,
  sortProducts,
  subtotal,
  toLines,
  whatsappUrl,
  type CartItem,
  type Product,
} from './index';

const product = (over: Partial<Product> & Pick<Product, 'handle'>): Product => ({
  title: over.handle,
  price: 1000,
  collections: ['tees'],
  colours: [{ name: 'Black', swatch: '#000', images: ['/a.svg'] }],
  sizes: ['M', 'L'],
  description: '',
  addedAt: '2026-01-01',
  ...over,
});

const catalog = [
  product({ handle: 'b-tee', title: 'B Tee', price: 3000, addedAt: '2026-02-01' }),
  product({ handle: 'a-jort', title: 'A Jort', price: 1000, collections: ['denim'], addedAt: '2026-03-01' }),
  product({ handle: 'c-cap', title: 'C Cap', price: 2000, soldOut: true }),
];
const handles = (list: readonly Product[]) => list.map((p) => p.handle);
const tee: CartItem = { handle: 'b-tee', colour: 'Black', size: 'M', quantity: 1 };

describe('money', () => {
  it('formats whole naira with separators', () => {
    expect(formatNaira(1250000)).toBe('₦1,250,000');
    expect(formatNaira(0)).toBe('₦0');
  });
});

describe('catalog', () => {
  it('lists a collection, and everything for "all"', () => {
    expect(handles(inCollection(catalog, 'denim'))).toEqual(['a-jort']);
    expect(inCollection(catalog, 'all')).toHaveLength(3);
    expect(inCollection(catalog, 'missing')).toEqual([]);
  });

  it('filters by availability and inclusive price bounds', () => {
    expect(handles(filterProducts(catalog, { ...NO_FILTERS, availability: 'in-stock' }))).toEqual(['b-tee', 'a-jort']);
    expect(handles(filterProducts(catalog, { ...NO_FILTERS, availability: 'sold-out' }))).toEqual(['c-cap']);
    expect(handles(filterProducts(catalog, { ...NO_FILTERS, minPrice: 2000, maxPrice: 3000 }))).toEqual(['b-tee', 'c-cap']);
  });

  it('sorts without changing the input', () => {
    expect(handles(sortProducts(catalog, 'price-asc'))).toEqual(['a-jort', 'c-cap', 'b-tee']);
    expect(handles(sortProducts(catalog, 'price-desc'))).toEqual(['b-tee', 'c-cap', 'a-jort']);
    expect(handles(sortProducts(catalog, 'title'))).toEqual(['a-jort', 'b-tee', 'c-cap']);
    expect(handles(sortProducts(catalog, 'newest'))[0]).toBe('a-jort');
    expect(handles(sortProducts(catalog, 'featured'))).toEqual(handles(catalog));
    expect(handles(catalog)).toEqual(['b-tee', 'a-jort', 'c-cap']);
  });

  it('searches every word and returns nothing for a blank query', () => {
    expect(handles(searchProducts(catalog, 'black JORT'))).toEqual(['a-jort']);
    expect(searchProducts(catalog, '   ')).toEqual([]);
  });
});

describe('cart', () => {
  it('merges the same choice and keeps different sizes apart', () => {
    const items = addItem(addItem(addItem([], tee), tee), { ...tee, size: 'L' });
    expect(items.map((i) => [i.size, i.quantity])).toEqual([['M', 2], ['L', 1]]);
  });

  it('caps quantity and removes a line at zero', () => {
    expect(addItem([], { ...tee, quantity: 99 })[0]?.quantity).toBe(MAX_QUANTITY);
    expect(setQuantity([tee], tee, 0)).toEqual([]);
    expect(addItem([], { ...tee, quantity: 0 })).toEqual([]);
  });

  it('prices lines from the catalog and drops what cannot be bought', () => {
    const lines = toLines(
      [
        { ...tee, quantity: 2 },
        { ...tee, size: 'XXL' },
        { ...tee, colour: 'Pink' },
        { ...tee, handle: 'gone' },
        { ...tee, handle: 'c-cap' },
      ],
      catalog,
    );
    expect(lines).toHaveLength(1);
    expect(subtotal(lines)).toBe(6000);
    expect(itemCount(lines)).toBe(2);
  });

  it('ignores damaged saved data', () => {
    expect(parseCart(null)).toEqual([]);
    expect(parseCart('not json')).toEqual([]);
    expect(parseCart('{"handle":"b-tee"}')).toEqual([]);
    expect(parseCart(JSON.stringify([tee, { ...tee, quantity: -1 }, { ...tee, quantity: 1.5 }, null]))).toEqual([tee]);
  });
});

describe('whatsapp checkout', () => {
  it('accepts international numbers only', () => {
    expect(normalisePhone('+234 (801) 234-5678')).toBe('2348012345678');
    expect(normalisePhone('08012345678')).toBeNull();
    expect(normalisePhone('')).toBeNull();
    expect(normalisePhone('+234abc')).toBeNull();
  });

  it('writes every line and the subtotal into the message', () => {
    const message = orderMessage('DHX 234', toLines([{ ...tee, quantity: 2 }], catalog));
    expect(message).toContain('1. B Tee (Black, M) x2 = ₦6,000');
    expect(message).toContain('Subtotal: ₦6,000');
  });

  it('builds an encoded link, or null without a valid number', () => {
    expect(whatsappUrl('2348012345678', 'a & b\nc')).toBe('https://wa.me/2348012345678?text=a%20%26%20b%0Ac');
    expect(whatsappUrl('', 'hi')).toBeNull();
  });
});
