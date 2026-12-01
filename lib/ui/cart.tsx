'use client';

import { createContext, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react';
import {
  addItem,
  itemCount,
  orderMessage,
  parseCart,
  setQuantity,
  subtotal,
  toLines,
  whatsappUrl,
  type CartItem,
  type CartKey,
  type CartLine,
  type Product,
} from '../commerce';

const STORAGE_KEY = 'dhx-cart-v1';
const EMPTY: CartItem[] = [];
const listeners = new Set<() => void>();
let cache: CartItem[] | null = null;

function readSaved(): CartItem[] {
  try {
    return parseCart(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return [];
  }
}

const getSnapshot = (): CartItem[] => (cache ??= readSaved());

function write(items: CartItem[]): void {
  cache = items;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage can be blocked or full; the cart still works until the tab closes.
  }
  listeners.forEach((notify) => notify());
}

/** Keeps open tabs in step with each other. */
function subscribe(notify: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    cache = readSaved();
    notify();
  };
  listeners.add(notify);
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(notify);
    window.removeEventListener('storage', onStorage);
  };
}

export interface Checkout {
  readonly message: string;
  /** Null until a valid WhatsApp number is configured. */
  readonly url: string | null;
}

interface CartApi {
  readonly lines: readonly CartLine[];
  readonly count: number;
  readonly total: number;
  readonly isOpen: boolean;
  readonly setOpen: (open: boolean) => void;
  readonly add: (item: CartItem) => void;
  readonly update: (key: CartKey, quantity: number) => void;
  /** Builds the WhatsApp order for the whole cart, or for the given items only. */
  readonly checkout: (items?: readonly CartItem[]) => Checkout;
}

const CartContext = createContext<CartApi | null>(null);

interface CartProviderProps {
  readonly brand: string;
  readonly whatsappNumber: string;
  readonly products: readonly Product[];
  readonly children: ReactNode;
}

export function CartProvider({ brand, whatsappNumber, products, children }: CartProviderProps) {
  const items = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  const [isOpen, setOpen] = useState(false);

  const api = useMemo<CartApi>(() => {
    const lines = toLines(items, products);
    return {
      lines,
      count: itemCount(lines),
      total: subtotal(lines),
      isOpen,
      setOpen,
      add: (item) => {
        write(addItem(getSnapshot(), item));
        setOpen(true);
      },
      update: (key, quantity) => write(setQuantity(getSnapshot(), key, quantity)),
      checkout: (only) => {
        const message = orderMessage(brand, only ? toLines(only, products) : lines);
        return { message, url: whatsappUrl(whatsappNumber, message) };
      },
    };
  }, [items, products, isOpen, brand, whatsappNumber]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart(): CartApi {
  const api = useContext(CartContext);
  if (!api) throw new Error('useCart must be used inside <CartProvider>');
  return api;
}
