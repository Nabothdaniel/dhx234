import styles from './Ticker.module.css';

/** An endless band of short phrases. Hovering pauses it. */
export function Ticker({ items }: { items: readonly string[] }) {
  // Two identical halves: when the first has scrolled past, the animation restarts without a seam.
  const half = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {[...items, ...items].map((item, i) => (
        <li key={`${item}-${i}`} aria-hidden={i >= items.length || undefined}>
          {item}
          <span aria-hidden>✦</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={styles.ticker}>
      <div className={styles.track}>
        {half(false)}
        {half(true)}
      </div>
    </div>
  );
}
