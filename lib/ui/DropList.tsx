'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { cx } from './cx';
import type { LinkItem } from './primitives';
import { step } from './step';
import styles from './DropList.module.css';

export type Drop = LinkItem & { readonly note: string; readonly image: string };

/** A list of collections with a large picture that follows the row being pointed at. */
export function DropList({ title, drops }: { title: ReactNode; drops: readonly Drop[] }) {
  const [active, setActive] = useState(0);

  return (
    <section className={styles.drops}>
      <div className={styles.aside}>
        <h2 data-reveal>{title}</h2>
        <div className={styles.preview} aria-hidden>
          {drops.map((drop, i) => (
            // Not lazy: a hidden picture must already be there when its row is pointed at.
            <img key={drop.href} src={drop.image} alt="" fetchPriority="low" className={cx(i === active && styles.shown)} />
          ))}
        </div>
      </div>
      <ul>
        {drops.map((drop, i) => (
          <li key={drop.href} data-reveal style={step(i)}>
            <Link href={drop.href} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <img src={drop.image} alt="" loading="lazy" />
              <span>{drop.label}</span>
              <small>{drop.note}</small>
              <b aria-hidden>↗</b>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
