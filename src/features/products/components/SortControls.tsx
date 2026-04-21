"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function SortControls() {
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4">
      <p className="text-sm text-gray-600">Sort products</p>
      <select
        defaultValue={searchParams.get("sort") ?? "newest"}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
        onChange={(event) => {
          const params = new URLSearchParams(searchParams.toString());
          params.set("sort", event.target.value);
          router.push(`/products?${params.toString()}`);
        }}
      >
        <option value="newest">Newest</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
        <option value="rating">Top Rated</option>
      </select>
    </div>
  );
}
