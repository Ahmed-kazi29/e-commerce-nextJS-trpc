import { createTRPCRouter } from "@/server/trpc";
import { categoriesRouter } from "@/server/routers/categories";
import { ordersRouter } from "@/server/routers/orders";
import { productsRouter } from "@/server/routers/products";

export const appRouter = createTRPCRouter({
  products: productsRouter,
  categories: categoriesRouter,
  orders: ordersRouter,
});

export type AppRouter = typeof appRouter;
