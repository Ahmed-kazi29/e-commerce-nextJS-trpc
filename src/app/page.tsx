import Link from "next/link";
import { Suspense } from "react";
import { revalidateTag, unstable_cache } from "next/cache";
import { ProductGrid } from "@/features/products/components/ProductGrid";
import { ProductGridSkeleton } from "@/features/products/components/ProductSkeleton";
import { serverCaller } from "@/lib/trpc-server";

const getFeaturedProducts = unstable_cache(
  async () => {
    const caller = await serverCaller();
    return caller.products.getFeatured();
  },
  ["featured-products"],
  {
    tags: ["featured"],
    revalidate: 3600,
  },
);

async function FeaturedProductsSection() {
  const featuredPromise = getFeaturedProducts();
  return <ProductGrid productsPromise={featuredPromise} />;
}

async function CategoryLinks() {
  const caller = await serverCaller();
  const categories = await caller.categories.getAll();

  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/products?category=${category.slug}`}
          className="rounded-xl border border-gray-200 bg-white p-4 text-center transition hover:border-indigo-200 hover:shadow-sm"
        >
          <h3 className="font-semibold text-gray-900">{category.name}</h3>
          <p className="mt-1 text-xs text-gray-500">{category.description}</p>
        </Link>
      ))}
    </div>
  );
}

export default async function HomePage() {
  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-2xl bg-linear-to-r from-indigo-600 to-indigo-500 px-8 py-16 text-white">
        <p className="text-sm uppercase tracking-[0.25em] text-indigo-100">
          New arrivals weekly
        </p>
        <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
          Shop premium essentials for home, work, and play.
        </h1>
        <p className="mt-4 max-w-xl text-indigo-100">
          Built with Next.js 16 App Router, Server Components, and fully typed
          tRPC procedures.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/products"
            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-indigo-700"
          >
            Start Shopping
          </Link>
          <form
            action={async () => {
              "use server";
              revalidateTag("featured", "max");
            }}
          >
            <button className="rounded-lg border border-white/50 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">
              Refresh Featured
            </button>
          </form>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Featured Products
          </h2>
          <Link
            href="/products"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            View all products
          </Link>
        </div>
        <Suspense fallback={<ProductGridSkeleton />}>
          <FeaturedProductsSection />
        </Suspense>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
        <CategoryLinks />
      </section>
    </div>
  );
}
