import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import { unstable_noStore } from "next/cache";
import { AddToCartButton } from "@/features/products/components/AddToCartButton";
import { serverCaller } from "@/lib/trpc-server";

const getProduct = cache(async (id: string) => {
  const caller = await serverCaller();
  return caller.products.getById({ id });
});

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const product = await getProduct(id);
    return {
      title: `${product.name} | NovaCart`,
      description: product.description,
    };
  } catch {
    return {
      title: "Product Not Found | NovaCart",
    };
  }
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  unstable_noStore();
  const { id } = await params;

  let product;
  try {
    product = await getProduct(id);
  } catch {
    notFound();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <img src={product.image} alt={product.name} className="h-full min-h-80 w-full rounded-2xl object-cover" />
      <div className="space-y-5">
        <p className="text-sm uppercase tracking-wide text-indigo-600">{product.category}</p>
        <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
        <p className="leading-relaxed text-gray-600">{product.description}</p>
        <p className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</p>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span>{product.rating.toFixed(1)} / 5 rating</span>
          <span>{product.reviewCount} reviews</span>
          <span>{product.stock} in stock</span>
        </div>
        <AddToCartButton product={product} className="w-full sm:w-auto" />
      </div>
    </div>
  );
}
