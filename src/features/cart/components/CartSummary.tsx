"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface CartSummaryProps {
  totalItems: number;
  totalPrice: number;
}

export function CartSummary({ totalItems, totalPrice }: CartSummaryProps) {
  return (
    <aside className="rounded-xl border border-gray-200 bg-white p-5">
      <h2 className="text-lg font-semibold text-gray-900">Order Summary</h2>
      <div className="mt-4 space-y-2 text-sm">
        <div className="flex items-center justify-between text-gray-600">
          <span>Items</span>
          <span>{totalItems}</span>
        </div>
        <div className="flex items-center justify-between text-gray-600">
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div className="flex items-center justify-between border-t border-gray-200 pt-3 text-base font-semibold text-gray-900">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>
      <Link href="/checkout" className="mt-4 block">
        <Button className="w-full">Proceed to Checkout</Button>
      </Link>
    </aside>
  );
}
