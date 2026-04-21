"use client";

import Link from "next/link";
import { CartItem } from "@/features/cart/components/CartItem";
import { CartSummary } from "@/features/cart/components/CartSummary";
import { useCartStore } from "@/features/cart/store/cartStore";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const totalItems = useCartStore((state) => state.totalItems);
  const totalPrice = useCartStore((state) => state.totalPrice);

  if (!items.length) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Your cart is empty</h1>
        <p className="mt-2 text-gray-600">Add products to continue checkout.</p>
        <Link href="/products" className="mt-4 inline-block text-indigo-600 hover:text-indigo-700">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <section className="space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">Your Cart</h1>
        {items.map((item) => (
          <CartItem key={item.productId} item={item} />
        ))}
      </section>
      <CartSummary totalItems={totalItems} totalPrice={totalPrice} />
    </div>
  );
}
