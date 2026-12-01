'use client';

import { useState } from 'react';
import type { Checkout } from './cart';
import { Button, buttonClass } from './primitives';
import styles from './CartDrawer.module.css';

/** Opens WhatsApp with the order filled in. Without a number it offers to copy the order instead. */
export function CheckoutButton({ order, label }: { order: Checkout; label: string }) {
  const [copied, setCopied] = useState<string | null>(null);

  if (order.url) {
    return (
      <a className={buttonClass('yellow')} href={order.url} target="_blank" rel="noopener noreferrer">
        {label} <span aria-hidden>↗</span>
      </a>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(order.message);
      setCopied('Order copied.');
    } catch {
      setCopied('Copying is blocked in this browser.');
    }
  };

  return (
    <div className={styles.offline}>
      <Button tone="yellow" disabled>
        {label}
      </Button>
      <p>WhatsApp checkout is not connected yet.</p>
      <Button onClick={copy}>Copy order</Button>
      <p role="status">{copied}</p>
    </div>
  );
}
