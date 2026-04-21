import { redirect } from "next/navigation";
import { AccountOverview } from "@/features/orders/components/AccountOverview";
import { auth } from "@/lib/auth";
import { serverCaller } from "@/lib/trpc-server";

export default async function AccountPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/account");
  }

  const caller = await serverCaller();
  const orders = await caller.orders.getOrdersByUser({ userId: session.user.id });
  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  return (
    <AccountOverview
      user={{
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
      }}
      orders={sortedOrders}
    />
  );
}
