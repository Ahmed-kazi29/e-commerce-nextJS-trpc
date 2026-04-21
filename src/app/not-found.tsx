import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-20 text-center">
      <div className="relative mb-8">
        <h1 className="text-9xl font-black tracking-tighter text-gray-100 sm:text-[12rem]">
          404
        </h1>
        <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-2xl font-bold text-gray-900 sm:text-4xl">
          Page Not Found
        </p>
      </div>

      <div className="max-w-md space-y-4">
        <p className="text-gray-600">
          Oops! The page you are looking for doesn't exist or has been moved to
          a new URL.
        </p>

        <div className="pt-4">
          <Link href="/">
            <Button className="h-11 px-8 text-base">Back to Home</Button>
          </Link>
        </div>
      </div>

      {/* Decorative background element */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_45%_at_50%_50%,rgba(79,70,229,0.05)_0%,transparent_100%)] pointer-events-none" />
    </div>
  );
}
