'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  filterProducts,
  NO_FILTERS,
  SORT_LABELS,
  sortProducts,
  type Availability,
  type Filters,
  type Product,
  type SortKey,
} from '../commerce';
import { ProductGrid } from './ProductGrid';
import { cx } from './cx';
import type { LinkItem } from './primitives';
import { step } from './step';
import styles from './CollectionView.module.css';

const AVAILABILITY_LABELS: Record<Availability, string> = {
  any: 'All',
  'in-stock': 'In stock',
  'sold-out': 'Sold out',
};

const keysOf = <K extends string>(record: Record<K, string>): K[] => Object.keys(record) as K[];

function Select<K extends string>(props: { label: string; value: K; options: Record<K, string>; onChange: (value: K) => void }) {
  return (
    <label className={styles.select}>
      <span>{props.label}</span>
      <select
        value={props.value}
        onChange={(event) => {
          const chosen = keysOf(props.options).find((key) => key === event.target.value);
          if (chosen) props.onChange(chosen);
        }}
      >
        {keysOf(props.options).map((key) => (
          <option key={key} value={key}>
            {props.options[key]}
          </option>
        ))}
      </select>
    </label>
  );
}

const toPrice = (text: string): number | null => (text.trim() === '' ? null : Math.max(Number(text) || 0, 0));

function PriceInput({ label, value, onChange }: { label: string; value: number | null; onChange: (v: number | null) => void }) {
  return (
    <label>
      {label} (₦)
      <input type="number" inputMode="numeric" min={0} value={value ?? ''} onChange={(e) => onChange(toPrice(e.target.value))} />
    </label>
  );
}

interface CollectionViewProps {
  readonly title: string;
  readonly tagline: string;
  readonly products: readonly Product[];
  readonly tabs: readonly LinkItem[];
  readonly activeHref: string;
}

/** Collection page: category tabs, filters, sort, grid density and the product grid. */
export function CollectionView({ title, tagline, products, tabs, activeHref }: CollectionViewProps) {
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [sort, setSort] = useState<SortKey>('featured');
  const [dense, setDense] = useState(false);
  const shown = sortProducts(filterProducts(products, filters), sort);
  const change = (part: Partial<Filters>) => setFilters((current) => ({ ...current, ...part }));

  return (
    <>
      <div className={styles.intro}>
        <h1 data-enter>{title}</h1>
        <p data-enter style={step(1)}>
          {tagline}
        </p>
      </div>

      <nav className={styles.tabs} aria-label="Collections">
        {tabs.map((tab) => (
          <Link key={tab.href} href={tab.href} aria-current={tab.href === activeHref ? 'page' : undefined}>
            {tab.label}
          </Link>
        ))}
      </nav>

      <div className={styles.toolbar}>
        <Select label="Availability" value={filters.availability} options={AVAILABILITY_LABELS} onChange={(availability) => change({ availability })} />
        <details className={styles.price}>
          <summary>Price ⌄</summary>
          <div>
            <PriceInput label="From" value={filters.minPrice} onChange={(minPrice) => change({ minPrice })} />
            <PriceInput label="To" value={filters.maxPrice} onChange={(maxPrice) => change({ maxPrice })} />
          </div>
        </details>
        <p className={styles.count} aria-live="polite">
          {shown.length} {shown.length === 1 ? 'item' : 'items'}
        </p>
        <Select label="Sort" value={sort} options={SORT_LABELS} onChange={setSort} />
        <div className={styles.density} role="group" aria-label="Grid size">
          {[false, true].map((value) => (
            <button
              key={String(value)}
              type="button"
              aria-pressed={dense === value}
              aria-label={value ? 'Small tiles' : 'Large tiles'}
              onClick={() => setDense(value)}
              className={cx(value && styles.small)}
            >
              {Array.from({ length: value ? 9 : 4 }, (_, i) => (
                <i key={i} />
              ))}
            </button>
          ))}
        </div>
      </div>

      {shown.length > 0 ? (
        // A new key replays the entrance when the list is re-sorted or re-filtered.
        <div key={`${sort}-${filters.availability}`} data-enter style={step(2)}>
          <ProductGrid products={shown} dense={dense} />
        </div>
      ) : (
        <div className={styles.empty}>
          <p>Nothing matches these filters.</p>
          <button type="button" onClick={() => setFilters(NO_FILTERS)}>
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
