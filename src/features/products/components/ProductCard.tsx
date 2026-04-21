import Link from "next/link";
import { AddToCartButton } from "@/features/products/components/AddToCartButton";
import { Badge } from "@/components/ui/Badge";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link href={`/products/${product.id}`}>
        <img src={product.image} alt={product.name} className="h-52 w-full object-cover" />
      </Link>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/products/${product.id}`} className="line-clamp-2 text-sm font-semibold text-gray-900">
            {product.name}
          </Link>
          <Badge>${product.price.toFixed(2)}</Badge>
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>
            {product.rating.toFixed(1)} / 5 ({product.reviewCount})
          </span>
          <span>Stock: {product.stock}</span>
        </div>

        <AddToCartButton product={product} className="w-full" />
      </div>
    </article>
  );
}
