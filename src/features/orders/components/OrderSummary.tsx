import type { Order } from "@/types";

interface OrderSummaryProps {
  order: Order;
}

export function OrderSummary({ order }: OrderSummaryProps) {
  return (
    <section className="mx-auto w-full max-w-2xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-900">Order Confirmed</h1>
      <p className="mt-1 text-sm text-gray-600">Order #{order.id}</p>

      <div className="mt-6 space-y-4">
        <div>
          <h2 className="text-sm font-semibold uppercase text-gray-500">Status</h2>
          <p className="text-base font-medium text-green-700">{order.status}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase text-gray-500">Shipping Address</h2>
          <p className="text-sm text-gray-700">
            {order.address.name}, {order.address.street}, {order.address.city}, {order.address.zip}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase text-gray-500">Items</h2>
          <ul className="mt-2 space-y-2 text-sm text-gray-700">
            {order.items.map((item) => (
              <li key={item.productId} className="flex justify-between">
                <span>
                  {item.name} x {item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <p className="text-lg font-semibold text-gray-900">Total: ${order.total.toFixed(2)}</p>
        </div>
      </div>
    </section>
  );
}
