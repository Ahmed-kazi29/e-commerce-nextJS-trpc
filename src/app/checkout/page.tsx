import { redirect } from "next/navigation";
import { CheckoutForm } from "@/features/checkout/components/CheckoutForm";
import { auth } from "@/lib/auth";

export default async function CheckoutPage() {
  const session = await auth();

  if (!session) {
    redirect("/login?callbackUrl=/checkout");
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-4">
      <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
      <CheckoutForm />
    </div>
  );
}
