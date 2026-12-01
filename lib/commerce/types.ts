export interface Colour {
  readonly name: string;
  /** Any CSS colour, used for the swatch dot. */
  readonly swatch: string;
  /** Paths under public/. The first image is the card and cart thumbnail. */
  readonly images: readonly string[];
}

export interface Product {
  /** URL slug, unique across the catalog. */
  readonly handle: string;
  readonly title: string;
  /** Whole naira. */
  readonly price: number;
  /** Collection handles this product belongs to. */
  readonly collections: readonly string[];
  readonly colours: readonly [Colour, ...Colour[]];
  readonly sizes: readonly [string, ...string[]];
  readonly description: string;
  /** ISO date, used by the "Newest" sort. */
  readonly addedAt: string;
  readonly soldOut?: boolean;
}

export interface Collection {
  readonly handle: string;
  readonly title: string;
  readonly tagline: string;
}
