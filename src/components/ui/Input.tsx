import type { InputHTMLAttributes } from "react";
import clsx from "clsx";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={clsx(
        "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none ring-indigo-500 transition placeholder:text-gray-400 focus:ring-2",
        className,
      )}
      {...props}
    />
  );
}
