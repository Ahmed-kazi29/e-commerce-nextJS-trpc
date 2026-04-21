"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";
import { useCartStore } from "@/features/cart/store/cartStore";
import { AddressStep } from "@/features/checkout/components/AddressStep";
import { PaymentStep } from "@/features/checkout/components/PaymentStep";
import { ReviewStep } from "@/features/checkout/components/ReviewStep";
import { useTrpcClient } from "@/components/layout/Providers";
import type { CheckoutAddress } from "@/features/checkout/types";
import { addressSchema, createOrderInputSchema } from "@/lib/schemas/api";
import type { ZodIssue } from "zod";

const defaultAddress: CheckoutAddress = {
  name: "",
  street: "",
  city: "",
  zip: "",
};

export function CheckoutForm() {
  const router = useRouter();
  const client = useTrpcClient();
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice);
  const clearCart = useCartStore((state) => state.clearCart);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [address, setAddress] = useState<CheckoutAddress>(defaultAddress);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [addressErrors, setAddressErrors] = useState<Partial<Record<keyof CheckoutAddress, string>>>({});

  const mapAddressIssues = (issues: ZodIssue[]) => {
    const nextErrors: Partial<Record<keyof CheckoutAddress, string>> = {};
    for (const issue of issues) {
      const [root, field] = issue.path;
      if (root === "address" && typeof field === "string" && field in defaultAddress) {
        const key = field as keyof CheckoutAddress;
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      if (typeof root === "string" && root in defaultAddress) {
        const key = root as keyof CheckoutAddress;
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
    }
    return nextErrors;
  };

  const validateAddress = () => {
    const result = addressSchema.safeParse(address);
    if (result.success) {
      setAddressErrors({});
      return true;
    }
    setAddressErrors(mapAddressIssues(result.error.issues));
    return false;
  };

  if (!items.length) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
        <p className="text-sm text-gray-600">Your cart is empty. Add products before checkout.</p>
        <Button className="mt-3" onClick={() => router.push("/products")}>
          Browse Products
        </Button>
      </div>
    );
  }

  const submitOrder = async () => {
    setSubmitting(true);
    setError("");
    const payload = {
      items,
      address,
      paymentMethod,
      total: totalPrice,
    };
    const payloadResult = createOrderInputSchema.safeParse(payload);
    if (!payloadResult.success) {
      setAddressErrors(mapAddressIssues(payloadResult.error.issues));
      const nonAddressIssue = payloadResult.error.issues.find((issue) => issue.path[0] !== "address");
      if (nonAddressIssue) {
        setError(nonAddressIssue.message);
      }
      setSubmitting(false);
      return;
    }
    try {
      const order = await client.orders.createOrder.mutate(payloadResult.data);
      clearCart();
      router.push(`/order-success?orderId=${order.id}`);
    } catch (cause: unknown) {
      if (cause instanceof Error && cause.message) {
        setError(cause.message);
      } else {
        setError("Failed to place order. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-500">
        <span className={step === 1 ? "text-indigo-600" : ""}>Address</span>
        <span>/</span>
        <span className={step === 2 ? "text-indigo-600" : ""}>Payment</span>
        <span>/</span>
        <span className={step === 3 ? "text-indigo-600" : ""}>Review</span>
      </div>

      {step === 1 && (
        <AddressStep
          value={address}
          onChange={(next) => {
            setAddress(next);
            if (Object.keys(addressErrors).length > 0) {
              const result = addressSchema.safeParse(next);
              if (result.success) {
                setAddressErrors({});
              } else {
                setAddressErrors(mapAddressIssues(result.error.issues));
              }
            }
          }}
          errors={addressErrors}
        />
      )}
      {step === 2 && <PaymentStep value={paymentMethod} onChange={setPaymentMethod} />}
      {step === 3 && (
        <ReviewStep items={items} address={address} paymentMethod={paymentMethod} total={totalPrice} />
      )}

      <div className="flex items-center justify-between">
        <Button variant="secondary" onClick={() => setStep((prev) => (prev === 1 ? prev : ((prev - 1) as 1 | 2 | 3)))}>
          Back
        </Button>

        {step < 3 ? (
          <Button
            onClick={() => {
              if (step === 1 && !validateAddress()) {
                setError("Please fix the highlighted address fields.");
                return;
              }
              setError("");
              setStep((prev) => ((prev + 1) as 1 | 2 | 3));
            }}
          >
            Continue
          </Button>
        ) : (
          <Button onClick={submitOrder} disabled={submitting}>
            {submitting ? "Placing order..." : "Place Order"}
          </Button>
        )}
      </div>

      <Toast message={error} open={Boolean(error)} onClose={() => setError("")} />
    </div>
  );
}
