import type { CSSProperties } from 'react';

/** Delays an animation by `index` steps. See motion.css. */
export const step = (index: number): CSSProperties => ({ '--i': index }) as CSSProperties;
