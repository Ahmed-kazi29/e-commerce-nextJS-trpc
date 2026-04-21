import { promises as fs } from "node:fs";
import path from "node:path";
import { createTRPCRouter, publicProcedure } from "@/server/trpc";
import { idInputSchema, productQueryInputSchema } from "@/lib/schemas/api";
import type { Product } from "@/types";

const productsFile = path.join(process.cwd(), "src/server/mock/products.json");

async function readProducts(): Promise<Product[]> {
  const raw = await fs.readFile(productsFile, "utf8");
  return JSON.parse(raw) as Product[];
}

export const productsRouter = createTRPCRouter({
  getAll: publicProcedure.input(productQueryInputSchema).query(async ({ input }) => {
    const products = await readProducts();
    const filtered = products.filter((product) => {
      const categoryMatch = input?.category ? product.category === input.category : true;
      const searchTerm = input?.search?.trim().toLowerCase();
      const searchMatch = searchTerm
        ? `${product.name} ${product.description}`.toLowerCase().includes(searchTerm)
        : true;
      return categoryMatch && searchMatch;
    });

    const sorted = [...filtered];
    if (input?.sort === "price_asc") {
      sorted.sort((a, b) => a.price - b.price);
    }
    if (input?.sort === "price_desc") {
      sorted.sort((a, b) => b.price - a.price);
    }
    if (input?.sort === "rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    if (input?.sort === "newest") {
      sorted.reverse();
    }

    return sorted;
  }),

  getById: publicProcedure
    .input(idInputSchema)
    .query(async ({ input }) => {
      const products = await readProducts();
      const product = products.find((item) => item.id === input.id);
      if (!product) {
        throw new Error("Product not found");
      }
      return product;
    }),

  getFeatured: publicProcedure.query(async () => {
    const products = await readProducts();
    return products.filter((product) => product.isFeatured);
  }),
});
