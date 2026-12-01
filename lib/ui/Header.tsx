'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from './cart';
import { ArrowLink, Drawer, type LinkItem } from './primitives';
import { step } from './step';
import styles from './Header.module.css';

interface HeaderProps {
  readonly logo: { readonly src: string; readonly alt: string };
  readonly categoryLabel: string;
  readonly categories: readonly LinkItem[];
  readonly shop: LinkItem;
  readonly searchHref: string;
}

/** Numbered navigation left, logo centred, shop, search and bag on the right. */
export function Header({ logo, categoryLabel, categories, shop, searchHref }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, setOpen } = useCart();

  return (
    <header className={styles.header}>
      <nav className={styles.left} aria-label="Main">
        <Link href="/" className={styles.wide}>
          <small>01.</small> Home
        </Link>
        <button type="button" className={styles.wide} aria-haspopup="dialog" onClick={() => setMenuOpen(true)}>
          <small>02.</small> {categoryLabel}
        </button>
        <button type="button" className={styles.burger} aria-label="Open menu" onClick={() => setMenuOpen(true)}>
          <span />
          <span />
        </button>
      </nav>

      <Link href="/" className={styles.logo}>
        <img src={logo.src} alt={logo.alt} />
      </Link>

      <div className={styles.right}>
        <div className={styles.wide}>
          <ArrowLink {...shop} accent />
        </div>
        <Link href={searchHref} aria-label="Search" className={styles.icon}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
        </Link>
        <button type="button" className={styles.icon} aria-label={`Bag, ${count} items`} onClick={() => setOpen(true)}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M5 8h14l-1 12H6L5 8Zm4 0V7a3 3 0 0 1 6 0v1" />
          </svg>
          {/* The key replays the "pop" every time the number changes. */}
          {count > 0 && (
            <b key={count} data-enter="pop">
              {count}
            </b>
          )}
        </button>
      </div>

      <Drawer open={menuOpen} title="Menu" onClose={() => setMenuOpen(false)}>
        <ul className={styles.menu}>
          {[{ label: 'Home', href: '/' }, ...categories, { label: 'Search', href: searchHref }].map((item, i) => (
            <li key={item.href} data-enter style={step(i)}>
              <Link href={item.href} onClick={() => setMenuOpen(false)}>
                <small>{String(i + 1).padStart(2, '0')}.</small> {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Drawer>
    </header>
  );
}
