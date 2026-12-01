'use client';

import { useState } from 'react';
import { searchProducts, type Product } from '../commerce';
import { ProductGrid } from './ProductGrid';
import styles from './SearchView.module.css';

export function SearchView({ products }: { products: readonly Product[] }) {
  const [query, setQuery] = useState('');
  const results = searchProducts(products, query);

  return (
    <>
      <div className={styles.search}>
        <label htmlFor="dhx-search">Search</label>
        <input
          id="dhx-search"
          type="search"
          autoFocus
          autoComplete="off"
          placeholder="Hoodie, denim, black…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <p aria-live="polite">{query.trim() ? `${results.length} found` : 'Type to search the collection.'}</p>
      </div>
      <ProductGrid products={results} />
    </>
  );
}
