"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/Input";
import type { Category } from "@/types";

interface FilterSidebarProps {
  categories: Category[];
}

export function FilterSidebar({ categories }: FilterSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/products?${params.toString()}`);
  };

  return (
    <aside className="space-y-4 rounded-xl border border-gray-200 bg-white p-4">
      <h2 className="text-sm font-semibold text-gray-900">Filters</h2>
      <div>
        <label className="mb-1 block text-xs font-medium text-gray-600">Search</label>
        <Input
          defaultValue={searchParams.get("search") ?? ""}
          placeholder="Search products..."
          onChange={(event) => updateParam("search", event.target.value)}
        />
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-gray-600">Category</label>
        <select
          defaultValue={searchParams.get("category") ?? ""}
          onChange={(event) => updateParam("category", event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
}
