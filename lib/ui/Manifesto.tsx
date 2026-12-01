'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { clamp01, onScrollFrame } from './scroll';
import { step } from './step';
import styles from './Manifesto.module.css';

/** A large statement whose words light up one by one as the visitor scrolls through it. */
export function Manifesto({ eyebrow, text }: { eyebrow: string; text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    const paragraph = ref.current;
    if (!paragraph || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    return onScrollFrame(() => {
      const { top, height } = paragraph.getBoundingClientRect();
      const view = window.innerHeight;
      // Starts as the text enters from below and is complete well before it leaves.
      paragraph.style.setProperty('--progress', String(clamp01((view * 0.85 - top) / (height + view * 0.3))));
    });
  }, []);

  return (
    <section className={styles.manifesto}>
      <h2>{eyebrow}</h2>
      <p ref={ref} style={{ '--count': words.length } as CSSProperties}>
        {words.map((word, i) => (
          <span key={`${word}-${i}`} style={step(i)}>
            {word}{' '}
          </span>
        ))}
      </p>
    </section>
  );
}
