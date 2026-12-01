'use client';

import { useState } from 'react';
import { formatNaira, MAX_QUANTITY, type Product } from '../commerce';
import { useCart } from './cart';
import { CheckoutButton } from './CheckoutButton';
import { Button, Stepper } from './primitives';
import { step } from './step';
import styles from './ProductDetail.module.css';

interface ChoiceProps {
  readonly legend: string;
  readonly options: readonly string[];
  readonly value: string;
  readonly onChange: (value: string) => void;
}

function Choice({ legend, options, value, onChange }: ChoiceProps) {
  return (
    <fieldset className={styles.choice}>
      <legend>
        {legend} <span>{value}</span>
      </legend>
      <div>
        {options.map((option) => (
          <button key={option} type="button" aria-pressed={option === value} onClick={() => onChange(option)}>
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Gallery on the left, sticky purchase panel on the right. Give it `key={product.handle}`. */
export function ProductDetail({ product }: { product: Product }) {
  const { add, checkout } = useCart();
  const [colourName, setColour] = useState(product.colours[0].name);
  const [size, setSize] = useState<string>(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const colour = product.colours.find((c) => c.name === colourName) ?? product.colours[0];
  const choice = { handle: product.handle, colour: colour.name, size, quantity };

  return (
    <article className={styles.product}>
      <div className={styles.gallery}>
        {colour.images.map((src, i) => (
          <img key={src} src={src} alt={`${product.title}, ${colour.name}, view ${i + 1}`} data-enter="settle" style={step(i)} />
        ))}
      </div>

      <div className={styles.panel} data-enter style={step(2)}>
        <h1>{product.title}</h1>
        <p className={styles.price}>{formatNaira(product.price)}</p>
        <Choice legend="Colour" options={product.colours.map((c) => c.name)} value={colour.name} onChange={setColour} />
        <Choice legend="Size" options={product.sizes} value={size} onChange={setSize} />

        {product.soldOut ? (
          <Button disabled>Sold out</Button>
        ) : (
          <>
            <div className={styles.row}>
              <Stepper label="Quantity" value={quantity} min={1} max={MAX_QUANTITY} onChange={setQuantity} />
              <Button tone="solid" onClick={() => add(choice)}>
                Add to bag
              </Button>
            </div>
            <CheckoutButton order={checkout([choice])} label="Buy now on WhatsApp" />
          </>
        )}

        <p className={styles.description}>{product.description}</p>
      </div>
    </article>
  );
}
