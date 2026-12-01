import Link from 'next/link';
import type { LinkItem } from './primitives';
import styles from './Footer.module.css';

interface FooterProps {
  readonly logo: { readonly src: string; readonly alt: string };
  readonly columns: readonly { readonly title: string; readonly links: readonly LinkItem[] }[];
  readonly note: string;
}

export function Footer({ logo, columns, note }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <img src={logo.src} alt={logo.alt} />
      {columns.map((column) => (
        <nav key={column.title} aria-label={column.title}>
          <h2>{column.title}</h2>
          <ul>
            {column.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}
      <p>{note}</p>
    </footer>
  );
}
