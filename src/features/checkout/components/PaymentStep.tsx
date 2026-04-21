"use client";

interface PaymentStepProps {
  value: string;
  onChange: (value: string) => void;
}

const methods = ["card", "upi", "cod"];

export function PaymentStep({ value, onChange }: PaymentStepProps) {
  return (
    <div className="grid gap-3">
      {methods.map((method) => (
        <label
          key={method}
          className={`flex cursor-pointer items-center justify-between rounded-lg border px-4 py-3 text-sm ${
            value === method ? "border-indigo-600 bg-indigo-50" : "border-gray-200"
          }`}
        >
          <span className="font-medium uppercase">{method}</span>
          <input
            type="radio"
            name="paymentMethod"
            checked={value === method}
            onChange={() => onChange(method)}
          />
        </label>
      ))}
    </div>
  );
}
