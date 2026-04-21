import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { CartClearer } from "@/features/cart/components/CartClearer";
import { OrderSummary } from "@/features/orders/components/OrderSummary";
import { serverCaller } from "@/lib/trpc-server";
import { auth } from "@/lib/auth";

interface OrderSuccessPageProps {
  searchParams: Promise<{ orderId?: string }>;
}

export default async function OrderSuccessPage({ searchParams }: OrderSuccessPageProps) {
  const { orderId } = await searchParams;

  if (!orderId) {
    notFound();
  }

  const session = await auth();
  if (!session) {
    redirect(`/login?callbackUrl=/order-success?orderId=${orderId}`);
  }

  const caller = await serverCaller();
  const order = await caller.orders.getOrderById({ id: orderId });

  return (
    <div className="space-y-6">
      <CartClearer />
      <OrderSummary order={order} />
      <div className="text-center">
        <Link href="/products" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
