'use client';

import Link from 'next/link';
import { useState } from 'react';
import { formatNaira, type Product } from '../commerce';
import { cx } from './cx';
import { step } from './step';
import styles from './ShopTheLook.module.css';

export interface Pin {
  readonly product: Product;
  /** Position on the picture, in percent from the left and the top. */
  readonly x: number;
  readonly y: number;
}

interface ShopTheLookProps {
  readonly title: string;
  readonly body: string;
  readonly image: string;
  readonly pins: readonly Pin[];
}

/** A photo with dots on the pieces being worn. Each dot and its list entry highlight each other. */
export function ShopTheLook({ title, body, image, pins }: ShopTheLookProps) {
  const [active, setActive] = useState(0);

  return (
    <section className={styles.look}>
      <div className={styles.photo} data-reveal="wipe">
        <img src={image} alt="" loading="lazy" />
        {pins.map(({ product, x, y }, i) => (
          <button
            key={product.handle}
            type="button"
            className={styles.pin}
            style={{ left: `${x}%`, top: `${y}%` }}
            aria-pressed={i === active}
            aria-label={`Show ${product.title}`}
            onClick={() => setActive(i)}
            onPointerEnter={() => setActive(i)}
          />
        ))}
      </div>

      <div className={styles.side}>
        <h2 data-reveal>{title}</h2>
        <p data-reveal style={step(1)}>
          {body}
        </p>
        <ul>
          {pins.map(({ product }, i) => (
            <li key={product.handle} data-reveal style={step(i + 2)}>
              <Link
                href={`/products/${product.handle}/`}
                className={cx(i === active && styles.on)}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <img src={product.colours[0].images[0]} alt="" loading="lazy" />
                <span>
                  {product.title}
                  <small>{formatNaira(product.price)}</small>
                </span>
                <b aria-hidden>↗</b>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
