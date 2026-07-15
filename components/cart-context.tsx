'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import type { CartItem, PlantProduct } from '@/lib/types';

type CartContextValue = {
  cart: CartItem[];
  itemCount: number;
  subtotal: number;
  addToCart: (product: PlantProduct) => void;
  incrementItem: (productId: string) => void;
  decrementItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'sahebjanjplants-cart';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setCart(JSON.parse(stored) as CartItem[]);
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart, hydrated]);

  const value = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const updateQuantity = (productId: string, delta: number) => {
      setCart((current) =>
        current
          .map((item) => (item.id === productId ? { ...item, quantity: item.quantity + delta } : item))
          .filter((item) => item.quantity > 0),
      );
    };

    return {
      cart,
      itemCount,
      subtotal,
      addToCart: (product: PlantProduct) =>
        setCart((current) => {
          const existing = current.find((item) => item.id === product.id);
          if (existing) {
            return current.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
          }
          return [...current, { ...product, quantity: 1 }];
        }),
      incrementItem: (productId: string) => updateQuantity(productId, 1),
      decrementItem: (productId: string) => updateQuantity(productId, -1),
      removeItem: (productId: string) => setCart((current) => current.filter((item) => item.id !== productId)),
      clearCart: () => setCart([]),
    };
  }, [cart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return context;
}
