import Link from "next/link";
import type { Order } from "@/types";

interface AccountOverviewProps {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
  };
  orders: Order[];
}

export function AccountOverview({ user, orders }: AccountOverviewProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">My Account</h1>
        <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <p className="text-gray-500">Name</p>
            <p className="font-medium text-gray-900">{user.name ?? "Demo User"}</p>
          </div>
          <div>
            <p className="text-gray-500">Email</p>
            <p className="font-medium text-gray-900">{user.email ?? "N/A"}</p>
          </div>
          <div>
            <p className="text-gray-500">User ID</p>
            <p className="font-medium text-gray-900">{user.id}</p>
          </div>
          <div>
            <p className="text-gray-500">Total Orders</p>
            <p className="font-medium text-gray-900">{orders.length}</p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900">Order History</h2>

        {!orders.length ? (
          <div className="mt-4 rounded-lg border border-dashed border-gray-300 bg-gray-50 p-6 text-sm text-gray-600">
            You have no orders yet. Place your first order from the products page.
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {orders.map((order) => (
              <article key={order.id} className="rounded-lg border border-gray-200 p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Order #{order.id}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(order.createdAt).toLocaleString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                    {order.status}
                  </span>
                </div>

                <ul className="mt-3 space-y-1 text-sm text-gray-700">
                  {order.items.map((item) => (
                    <li key={item.productId} className="flex justify-between">
                      <span>
                        {item.name} x {item.quantity}
                      </span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex items-center justify-between border-t border-gray-200 pt-3">
                  <p className="text-sm font-semibold text-gray-900">Total: ${order.total.toFixed(2)}</p>
                  <Link href={`/order-success?orderId=${order.id}`} className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
                    View details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
