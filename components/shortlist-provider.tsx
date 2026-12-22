"use client";

import * as React from "react";
import type { LightingProduct } from "@/data/lighting";

export interface ShortlistItem {
  product: LightingProduct;
  quantity: number;
}

interface ShortlistContextValue {
  items: ShortlistItem[];
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: LightingProduct) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearItems: () => void;
  hasItem: (productId: string) => boolean;
  totalCount: number;
  totalEstimateLkr: number;
}

const ShortlistContext = React.createContext<ShortlistContextValue | null>(null);

export function ShortlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<ShortlistItem[]>([]);
  const [isOpen, setIsOpen] = React.useState(false);

  const addItem = React.useCallback((product: LightingProduct) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const removeItem = React.useCallback((productId: string) => {
    setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  }, []);

  const updateQuantity = React.useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.product.id === productId ? { ...entry, quantity } : entry,
      ),
    );
  }, []);

  const clearItems = React.useCallback(() => setItems([]), []);

  const hasItem = React.useCallback(
    (productId: string) => items.some((entry) => entry.product.id === productId),
    [items],
  );

  const totalCount = React.useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items],
  );

  const totalEstimateLkr = React.useMemo(
    () =>
      items.reduce(
        (sum, entry) => sum + entry.product.priceLkr * entry.quantity,
        0,
      ),
    [items],
  );

  return (
    <ShortlistContext.Provider
      value={{
        items,
        isOpen,
        openDrawer: () => setIsOpen(true),
        closeDrawer: () => setIsOpen(false),
        addItem,
        removeItem,
        updateQuantity,
        clearItems,
        hasItem,
        totalCount,
        totalEstimateLkr,
      }}
    >
      {children}
    </ShortlistContext.Provider>
  );
}

export function useShortlist() {
  const ctx = React.useContext(ShortlistContext);
  if (!ctx) {
    throw new Error("useShortlist must be used within ShortlistProvider");
  }
  return ctx;
}
