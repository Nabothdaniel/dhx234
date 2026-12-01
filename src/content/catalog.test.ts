import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { COLLECTIONS, PRODUCTS } from './catalog';
import { HOME } from './home';
import { SITE } from './site';

const onDisk = (path: string) => existsSync(join(import.meta.dirname, '../../public', path));
const unique = (values: readonly string[]) => new Set(values).size === values.length;

/** Run after editing the catalog: it catches missing pictures and typos before upload. */
describe('static catalog', () => {
  it('has unique handles, collections and colour names', () => {
    expect(unique(PRODUCTS.map((p) => p.handle))).toBe(true);
    expect(unique(COLLECTIONS.map((c) => c.handle))).toBe(true);
    for (const p of PRODUCTS) expect(unique(p.colours.map((c) => c.name)), p.handle).toBe(true);
  });

  it('only uses collections that exist, with positive whole prices', () => {
    const known = COLLECTIONS.map((c) => c.handle);
    for (const p of PRODUCTS) {
      expect(p.collections.filter((c) => !known.includes(c)), p.handle).toEqual([]);
      expect(Number.isInteger(p.price) && p.price > 0, p.handle).toBe(true);
    }
  });

  it('gives every collection a cover and pins only real products', () => {
    expect(COLLECTIONS.filter((c) => !HOME.dropCovers[c.handle])).toEqual([]);
    const handles = PRODUCTS.map((p) => p.handle);
    expect(HOME.shopTheLook.pins.filter((pin) => !handles.includes(pin.handle))).toEqual([]);
  });

  it('points at pictures that exist', () => {
    const pictures = [
      SITE.logo.src,
      ...HOME.hero.slides.map((slide) => slide.image),
      ...Object.values(HOME.dropCovers),
      HOME.shopTheLook.image,
      HOME.statement.image,
      HOME.campaign.image,
      ...HOME.looks.map((look) => look.image),
      ...PRODUCTS.flatMap((p) => p.colours.flatMap((c) => c.images)),
    ];
    expect(pictures.filter((path) => !onDisk(path))).toEqual([]);
  });
});
