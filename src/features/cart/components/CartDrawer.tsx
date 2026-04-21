"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/features/cart/store/cartStore";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-60 flex justify-end transition-all duration-300 ${open ? "pointer-events-auto visible" : "pointer-events-none invisible"}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />
      <div
        className={`relative flex h-full w-full max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <h2 className="text-xl font-bold text-gray-900">Your Cart</h2>
          <Button variant="ghost" onClick={onClose} className="rounded-full">
            Close
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.map((item) => (
            <div
              key={item.productId}
              className="mb-4 flex items-center gap-4 rounded-xl border border-gray-100 p-3 transition-colors hover:bg-gray-50"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-16 w-16 rounded-lg object-cover shadow-sm"
              />
              <div className="flex-1">
                <p className="line-clamp-2 text-sm font-semibold text-gray-900">
                  {item.name}
                </p>
                <p className="mt-1 text-sm text-indigo-600 font-medium">
                  {item.quantity} x ${item.price.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
          {!items.length && (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-gray-500">Your cart is empty.</p>
              <Button className="mt-4" onClick={onClose}>
                Start Shopping
              </Button>
            </div>
          )}
        </div>

        <div className="border-t border-gray-100 bg-gray-50/50 p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-base font-medium text-gray-600">
              Subtotal
            </span>
            <span className="text-xl font-bold text-gray-900">
              ${totalPrice.toFixed(2)}
            </span>
          </div>
          <Link href="/cart" onClick={onClose}>
            <Button className="w-full">View Shopping Cart</Button>
          </Link>
        </div>
      </div>
    </div>,
    document.body,
  );
}
