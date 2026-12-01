'use client';

import Link from 'next/link';
import { formatNaira, MAX_QUANTITY } from '../commerce';
import { useCart } from './cart';
import { CheckoutButton } from './CheckoutButton';
import { Drawer, Stepper } from './primitives';
import styles from './CartDrawer.module.css';

export function CartDrawer({ shopHref }: { shopHref: string }) {
  const { lines, total, isOpen, setOpen, update, checkout } = useCart();
  const close = () => setOpen(false);

  return (
    <Drawer open={isOpen} title="Your bag" onClose={close}>
      {lines.length === 0 ? (
        <div className={styles.empty}>
          <p>Your bag is empty.</p>
          <Link href={shopHref} onClick={close}>
            Continue shopping ↗
          </Link>
        </div>
      ) : (
        <>
          <ul>
            {lines.map((line) => (
              <li key={`${line.handle}|${line.colour}|${line.size}`} className={styles.line}>
                <img src={line.image} alt="" />
                <div>
                  <Link href={`/products/${line.handle}/`} onClick={close}>
                    {line.title}
                  </Link>
                  <p className={styles.meta}>
                    {line.colour} · {line.size}
                  </p>
                  <div className={styles.controls}>
                    <Stepper
                      label={`Quantity of ${line.title}`}
                      value={line.quantity}
                      min={1}
                      max={MAX_QUANTITY}
                      onChange={(quantity) => update(line, quantity)}
                    />
                    <button type="button" className={styles.remove} onClick={() => update(line, 0)}>
                      Remove
                    </button>
                  </div>
                </div>
                <p>{formatNaira(line.total)}</p>
              </li>
            ))}
          </ul>
          <div className={styles.summary}>
            <p>
              <span>Subtotal</span>
              <strong>{formatNaira(total)}</strong>
            </p>
            <p className={styles.meta}>Delivery is agreed on WhatsApp.</p>
            <CheckoutButton order={checkout()} label="Checkout on WhatsApp" />
          </div>
        </>
      )}
    </Drawer>
  );
}
