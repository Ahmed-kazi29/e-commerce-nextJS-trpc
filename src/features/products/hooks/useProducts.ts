"use client";

import { useMemo } from "react";
import type { Product } from "@/types";
import { useUIStore } from "@/features/products/store/uiStore";

export function useProducts(products: Product[]) {
  const { filters } = useUIStore();

  return useMemo(
    () =>
      products.filter(
        (product) =>
          (filters.category ? product.category === filters.category : true) &&
          product.price >= filters.minPrice &&
          product.price <= filters.maxPrice &&
          product.rating >= filters.minRating,
      ),
    [products, filters],
  );
}
