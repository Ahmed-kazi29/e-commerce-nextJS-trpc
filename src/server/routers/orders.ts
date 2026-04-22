import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { TRPCError } from "@trpc/server";
import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "@/server/trpc";
import {
  createOrderInputSchema,
  idInputSchema,
  userIdInputSchema,
} from "@/lib/schemas/api";
import type { Order } from "@/types";

const ordersFile = path.join(process.cwd(), "src/server/mock/orders.json");

async function readOrders(): Promise<Order[]> {
  try {
    const raw = await fs.readFile(ordersFile, "utf8");
    if (!raw.trim()) return [];
    return JSON.parse(raw) as Order[];
  } catch (error) {
    console.error("Error reading orders file:", error);
    return [];
  }
}

async function writeOrders(orders: Order[]) {
  await fs.writeFile(ordersFile, JSON.stringify(orders, null, 2), "utf8");
}

export const ordersRouter = createTRPCRouter({
  createOrder: protectedProcedure
    .input(createOrderInputSchema)
    .mutation(async ({ ctx, input }) => {
      if (!ctx.session?.user?.id) {
        throw new TRPCError({ code: "UNAUTHORIZED" });
      }

      const orders = await readOrders();
      const order: Order = {
        id: randomUUID(),
        userId: ctx.session.user.id,
        items: input.items,
        address: input.address,
        paymentMethod: input.paymentMethod,
        total: input.total,
        status: "confirmed",
        createdAt: new Date().toISOString(),
      };

      orders.push(order);
      await writeOrders(orders);
      return order;
    }),

  getOrderById: protectedProcedure
    .input(idInputSchema)
    .query(async ({ ctx, input }) => {
      const orders = await readOrders();
      const order = orders.find((item) => item.id === input.id);
      if (!order) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Order not found" });
      }

      if (order.userId !== ctx.session.user.id) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "You do not have permission to view this order",
        });
      }

      return order;
    }),

  getOrdersByUser: protectedProcedure
    .input(userIdInputSchema.optional())
    .query(async ({ ctx, input }) => {
      const orders = await readOrders();
      const requestedUserId = input?.userId ?? ctx.session.user.id;
      if (requestedUserId !== ctx.session.user.id) {
        throw new TRPCError({ code: "UNAUTHORIZED" });
      }
      return orders.filter((order) => order.userId === requestedUserId);
    }),
});
