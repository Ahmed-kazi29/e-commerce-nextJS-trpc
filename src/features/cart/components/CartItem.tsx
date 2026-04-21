"use client";

import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/features/cart/store/cartStore";
import type { CartItem as CartItemType } from "@/types";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const updateQty = useCartStore((state) => state.updateQty);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <div className="flex items-center gap-4 rounded-xl border border-gray-200 p-4">
      <img src={item.image} alt={item.name} className="h-20 w-20 rounded-lg object-cover" />
      <div className="flex-1 space-y-1">
        <h3 className="font-medium text-gray-900">{item.name}</h3>
        <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => updateQty(item.productId, item.quantity - 1)}>
            -
          </Button>
          <span className="w-8 text-center text-sm">{item.quantity}</span>
          <Button variant="secondary" onClick={() => updateQty(item.productId, item.quantity + 1)}>
            +
          </Button>
          <Button variant="ghost" className="ml-2 text-red-600" onClick={() => removeItem(item.productId)}>
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
}
