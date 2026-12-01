import Link from 'next/link';
import { formatNaira, type Product } from '../commerce';
import { cx } from './cx';
import { step } from './step';
import styles from './ProductGrid.module.css';

export function ProductCard({ product }: { product: Product }) {
  const [front, back] = product.colours[0].images;
  return (
    <Link href={`/products/${product.handle}/`} className={styles.card}>
      <div className={styles.media}>
        <img src={front} alt="" loading="lazy" />
        {back && <img src={back} alt="" loading="lazy" className={styles.back} />}
        {product.soldOut && <span className={styles.badge}>Sold out</span>}
      </div>
      <h3>{product.title}</h3>
      <p>{formatNaira(product.price)}</p>
      {product.colours.length > 1 && (
        <ul className={styles.swatches} aria-label={`Colours: ${product.colours.map((c) => c.name).join(', ')}`}>
          {product.colours.map((colour) => (
            <li key={colour.name} style={{ background: colour.swatch }} />
          ))}
        </ul>
      )}
    </Link>
  );
}

export function ProductGrid({ products, dense = false }: { products: readonly Product[]; dense?: boolean }) {
  return (
    <ul className={cx(styles.grid, dense && styles.dense)}>
      {products.map((product, i) => (
        <li key={product.handle} data-reveal style={step(i % 4)}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
