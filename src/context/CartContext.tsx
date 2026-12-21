"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { ProductItem } from "@/data/products";

export interface CartEntry {
  product: ProductItem;
  quantity: number;
}

interface CartContextValue {
  items: CartEntry[];
  isOpen: boolean;
  totalItems: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: ProductItem, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "carvibes_canada_cart_v1";
const EMPTY_CART: CartEntry[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedSnapshot: CartEntry[] = EMPTY_CART;

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): CartEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedSnapshot;
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = EMPTY_CART;
      return cachedSnapshot;
    }
    const parsed = JSON.parse(raw) as CartEntry[];
    cachedSnapshot = Array.isArray(parsed) ? parsed : EMPTY_CART;
    return cachedSnapshot;
  } catch {
    return EMPTY_CART;
  }
}

function getServerSnapshot(): CartEntry[] {
  return EMPTY_CART;
}

function writeCart(next: CartEntry[]) {
  try {
    const raw = JSON.stringify(next);
    cachedRaw = raw;
    cachedSnapshot = next;
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // ignore storage errors
  }
  emitChange();
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((product: ProductItem, quantity = 1) => {
    const current = getSnapshot();
    const existing = current.find((e) => e.product.id === product.id);
    const next = existing
      ? current.map((e) =>
          e.product.id === product.id
            ? { ...e, quantity: e.quantity + quantity }
            : e
        )
      : [...current, { product, quantity }];
    writeCart(next);
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const current = getSnapshot();
    const next =
      quantity <= 0
        ? current.filter((e) => e.product.id !== productId)
        : current.map((e) =>
            e.product.id === productId ? { ...e, quantity } : e
          );
    writeCart(next);
  }, []);

  const removeItem = useCallback((productId: string) => {
    const current = getSnapshot();
    writeCart(current.filter((e) => e.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    writeCart(EMPTY_CART);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, entry) => sum + entry.product.price * entry.quantity,
        0
      ),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      isOpen,
      totalItems,
      subtotal,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      isOpen,
      totalItems,
      subtotal,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
