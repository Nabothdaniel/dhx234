'use client';

import { useEffect, useRef } from 'react';
import type { Product } from '../commerce';
import { ProductCard } from './ProductGrid';
import { SectionHeading } from './sections';
import { clamp01, onScrollFrame } from './scroll';
import type { LinkItem } from './primitives';
import styles from './ProductRail.module.css';

/** Large screens with room to spare. Everyone else swipes the row sideways. */
const PINNABLE = '(min-width: 761px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)';

const headerHeight = (element: Element) => parseFloat(getComputedStyle(element).getPropertyValue('--dhx-header')) || 0;

/** A row of products that holds still while scrolling down moves it sideways. */
export function ProductRail({ title, link, products }: { title: string; link: LinkItem; products: readonly Product[] }) {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const root = section.current;
    const frame = viewport.current;
    const row = track.current;
    if (!root || !frame || !row) return;
    const media = window.matchMedia(PINNABLE);

    return onScrollFrame(() => {
      const travel = row.offsetWidth - frame.clientWidth;
      if (!media.matches || travel <= 0) {
        delete root.dataset.pinned;
        return;
      }
      root.dataset.pinned = 'true';
      root.style.setProperty('--travel', `${travel}px`);
      const { top, height } = root.getBoundingClientRect();
      const header = headerHeight(root);
      const distance = height - (window.innerHeight - header);
      root.style.setProperty('--progress', String(clamp01((header - top) / distance)));
    });
  }, [products]);

  /** Keyboard users: scroll the page so the focused card is on screen. */
  const reveal = (card: HTMLElement) => {
    const root = section.current;
    const row = track.current;
    const frame = viewport.current;
    if (!root?.dataset.pinned || !row || !frame) return;
    const travel = row.offsetWidth - frame.clientWidth;
    const header = headerHeight(root);
    const distance = root.offsetHeight - (window.innerHeight - header);
    const start = root.getBoundingClientRect().top + window.scrollY - header;
    window.scrollTo({ top: start + clamp01((card.offsetLeft - card.offsetWidth) / travel) * distance });
  };

  return (
    <section ref={section} className={styles.rail}>
      <div className={styles.stage}>
        <SectionHeading title={title} link={link} />
        <div ref={viewport} className={styles.viewport}>
          <ul ref={track} className={styles.track}>
            {products.map((product) => (
              <li
                key={product.handle}
                onFocus={(event) => {
                  if (event.target.matches(':focus-visible')) reveal(event.currentTarget);
                }}
              >
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.bar} aria-hidden>
          <span />
        </div>
      </div>
    </section>
  );
}
