"use client";

import { use } from "react";
import { ProductCard } from "@/features/products/components/ProductCard";
import type { Product } from "@/types";

interface ProductGridProps {
  productsPromise: Promise<Product[]>;
}

export function ProductGrid({ productsPromise }: ProductGridProps) {
  const products = use(productsPromise);

  if (!products.length) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center text-sm text-gray-500">
        No products found for your current filters.
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
