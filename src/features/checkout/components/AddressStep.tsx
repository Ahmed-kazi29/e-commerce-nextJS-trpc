"use client";

import { Input } from "@/components/ui/Input";
import type { CheckoutAddress } from "@/features/checkout/types";

interface AddressStepProps {
  value: CheckoutAddress;
  onChange: (next: CheckoutAddress) => void;
  errors?: Partial<Record<keyof CheckoutAddress, string>>;
}

export function AddressStep({ value, onChange, errors }: AddressStepProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className="mb-1 block text-sm font-medium text-gray-700">Full Name</label>
        <Input
          value={value.name}
          onChange={(event) => onChange({ ...value, name: event.target.value })}
          placeholder="Jane Doe"
        />
        {errors?.name ? <p className="mt-1 text-xs text-red-600">{errors.name}</p> : null}
      </div>
      <div className="sm:col-span-2">
        <label className="mb-1 block text-sm font-medium text-gray-700">Street</label>
        <Input
          value={value.street}
          onChange={(event) => onChange({ ...value, street: event.target.value })}
          placeholder="123 Main Street"
        />
        {errors?.street ? <p className="mt-1 text-xs text-red-600">{errors.street}</p> : null}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">City</label>
        <Input
          value={value.city}
          onChange={(event) => onChange({ ...value, city: event.target.value })}
          placeholder="San Francisco"
        />
        {errors?.city ? <p className="mt-1 text-xs text-red-600">{errors.city}</p> : null}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">ZIP</label>
        <Input
          value={value.zip}
          onChange={(event) => onChange({ ...value, zip: event.target.value })}
          placeholder="94103"
        />
        {errors?.zip ? <p className="mt-1 text-xs text-red-600">{errors.zip}</p> : null}
      </div>
    </div>
  );
}
