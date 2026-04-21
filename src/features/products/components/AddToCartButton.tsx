"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";
import { useCartStore } from "@/features/cart/store/cartStore";
import type { Product } from "@/types";

interface AddToCartButtonProps {
  product: Product;
  className?: string;
}

export function AddToCartButton({ product, className }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        className={className}
        onClick={() => {
          addItem(product);
          setOpen(true);
        }}
      >
        Add to Cart
      </Button>
      <Toast message={`${product.name} added to cart`} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
