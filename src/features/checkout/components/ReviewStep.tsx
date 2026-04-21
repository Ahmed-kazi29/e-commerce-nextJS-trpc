"use client";

import type { CartItem } from "@/types";
import type { CheckoutAddress } from "@/features/checkout/types";

interface ReviewStepProps {
  items: CartItem[];
  address: CheckoutAddress;
  paymentMethod: string;
  total: number;
}

export function ReviewStep({ items, address, paymentMethod, total }: ReviewStepProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-gray-200 p-4">
        <h3 className="font-semibold">Shipping Address</h3>
        <p className="mt-2 text-sm text-gray-600">
          {address.name}, {address.street}, {address.city} {address.zip}
        </p>
      </div>
      <div className="rounded-lg border border-gray-200 p-4">
        <h3 className="font-semibold">Payment</h3>
        <p className="mt-2 text-sm text-gray-600 uppercase">{paymentMethod}</p>
      </div>
      <div className="rounded-lg border border-gray-200 p-4">
        <h3 className="font-semibold">Items</h3>
        <ul className="mt-2 space-y-1 text-sm text-gray-600">
          {items.map((item) => (
            <li key={item.productId}>
              {item.name} x {item.quantity}
            </li>
          ))}
        </ul>
        <p className="mt-3 font-semibold text-gray-900">Total: ${total.toFixed(2)}</p>
      </div>
    </div>
  );
}
