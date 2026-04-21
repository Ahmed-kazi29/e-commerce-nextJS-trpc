"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Product } from "@/types";

interface CartState {
  items: CartItem[];
  totalPrice: number;
  totalItems: number;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const compute = (items: CartItem[]) => ({
  totalPrice: Number(items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)),
  totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
});

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      totalPrice: 0,
      totalItems: 0,
      addItem: (product) =>
        set((state) => {
          const existing = state.items.find((item) => item.productId === product.id);
          const items = existing
            ? state.items.map((item) =>
                item.productId === product.id
                  ? {
                      ...item,
                      quantity: Math.min(item.quantity + 1, product.stock),
                    }
                  : item,
              )
            : [
                ...state.items,
                {
                  productId: product.id,
                  name: product.name,
                  image: product.image,
                  price: product.price,
                  quantity: 1,
                  stock: product.stock,
                },
              ];
          return { items, ...compute(items) };
        }),
      removeItem: (productId) =>
        set((state) => {
          const items = state.items.filter((item) => item.productId !== productId);
          return { items, ...compute(items) };
        }),
      updateQty: (productId, quantity) =>
        set((state) => {
          const items = state.items
            .map((item) =>
              item.productId === productId
                ? {
                    ...item,
                    quantity: Math.max(1, Math.min(quantity, item.stock)),
                  }
                : item,
            )
            .filter((item) => item.quantity > 0);
          return { items, ...compute(items) };
        }),
      clearCart: () =>
        set({
          items: [],
          totalPrice: 0,
          totalItems: 0,
        }),
    }),
    {
      name: "cart-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        totalPrice: state.totalPrice,
        totalItems: state.totalItems,
      }),
    },
  ),
);
