"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import type { CartItem } from "@/types";

interface CartNotice {
  /** Muda a cada adição, para reiniciar o aviso mesmo se o produto for o mesmo. */
  key: number;
  name: string;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  total: number;
  /** Último item adicionado — usado pelo aviso "na sacola". */
  notice: CartNotice | null;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  clear: () => void;
  dismissNotice: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/**
 * Sacola em memória (some ao recarregar a página).
 * Próximo passo natural: persistir em localStorage ou numa API de pedidos.
 */
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [notice, setNotice] = useState<CartNotice | null>(null);
  const noticeKey = useRef(0);

  const addItem = useCallback((item: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    noticeKey.current += 1;
    setNotice({ key: noticeKey.current, name: item.name });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const dismissNotice = useCallback(() => setNotice(null), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((sum, i) => sum + i.quantity, 0),
      total: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      notice,
      addItem,
      removeItem,
      clear,
      dismissNotice,
    }),
    [items, notice, addItem, removeItem, clear, dismissNotice],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de <CartProvider>");
  return ctx;
}
