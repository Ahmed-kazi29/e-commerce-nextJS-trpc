import { Suspense } from "react";
import { unstable_noStore } from "next/cache";
import { FilterSidebar } from "@/features/products/components/FilterSidebar";
import { ProductGrid } from "@/features/products/components/ProductGrid";
import { ProductGridSkeleton } from "@/features/products/components/ProductSkeleton";
import { SortControls } from "@/features/products/components/SortControls";
import { serverCaller } from "@/lib/trpc-server";
import { productQueryInputSchema } from "@/lib/schemas/api";

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
    sort?: string;
    search?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  unstable_noStore();
  const params = await searchParams;
  const caller = await serverCaller();
  const parsedParams = productQueryInputSchema.safeParse({
    category: params.category,
    sort: params.sort,
    search: params.search,
  });
  const filters = parsedParams.success ? parsedParams.data : undefined;

  const productsPromise = caller.products.getAll(filters);
  const categories = await caller.categories.getAll();

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <FilterSidebar categories={categories} />
      <section className="space-y-4">
        <SortControls />
        <Suspense fallback={<ProductGridSkeleton />}>
          <ProductGrid productsPromise={productsPromise} />
        </Suspense>
      </section>
    </div>
  );
}
