'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx';
import styles from './primitives.module.css';

export interface LinkItem {
  readonly label: string;
  readonly href: string;
}

export function ArrowLink({ href, label, accent = false }: LinkItem & { accent?: boolean }) {
  return (
    <Link href={href} className={cx(styles.arrowLink, accent && styles.accent)}>
      {label}
      <span aria-hidden>↗</span>
    </Link>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return <span className={styles.pill}>{children}</span>;
}

export type ButtonTone = 'outline' | 'solid' | 'yellow';

export const buttonClass = (tone: ButtonTone = 'outline'): string =>
  cx(styles.button, tone !== 'outline' && styles[tone]);

export function Button({ tone, type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: ButtonTone }) {
  return <button {...rest} type={type} className={buttonClass(tone)} />;
}

interface DrawerProps {
  readonly open: boolean;
  readonly title: string;
  readonly onClose: () => void;
  readonly children: ReactNode;
}

/** Right-hand sheet. The native dialog supplies the focus trap and Escape key. */
export function Drawer({ open, title, onClose, children }: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={styles.drawer}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.panel}>
        <div className={styles.drawerHead}>
          <h2 id={titleId}>{title}</h2>
          <button type="button" onClick={onClose}>
            Close ✕
          </button>
        </div>
        <div className={styles.drawerBody}>{children}</div>
      </div>
    </dialog>
  );
}

interface StepperProps {
  readonly value: number;
  readonly min: number;
  readonly max: number;
  readonly label: string;
  readonly onChange: (value: number) => void;
}

export function Stepper({ value, min, max, label, onChange }: StepperProps) {
  return (
    <div className={styles.stepper} role="group" aria-label={label}>
      <button type="button" aria-label="Decrease" disabled={value <= min} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output>{value}</output>
      <button type="button" aria-label="Increase" disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}
