"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { CartDrawer } from "@/features/cart/components/CartDrawer";
import { useCartStore } from "@/features/cart/store/cartStore";

export function Navbar() {
  const { data: session } = useSession();
  const userEmail = session?.user?.email;
  const totalItems = useCartStore((state) => state.totalItems);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="container-page grid grid-cols-2 items-center gap-3 py-3 md:grid-cols-[180px_1fr_auto]">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-indigo-700"
        >
          NovaCart
        </Link>

        <form action="/products" className="hidden md:block">
          <Input
            name="search"
            placeholder="Search for products and hit enter"
            className="bg-white"
          />
        </form>

        <div className="ml-auto flex items-center gap-3">
          <button
            className="relative rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium hover:bg-gray-50"
            onClick={() => setDrawerOpen(true)}
          >
            Cart
            {totalItems > 0 ? (
              <span className="ml-2">
                <Badge>{totalItems}</Badge>
              </span>
            ) : null}
          </button>

          {userEmail ? (
            <div className="flex items-center gap-2">
              <Link
                href="/account"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                My Account
              </Link>
              <Button
                variant="secondary"
                onClick={() => {
                  signOut({ callbackUrl: "/" });
                }}
              >
                Logout
              </Button>
            </div>
          ) : (
            <Link
              href="/login"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Login
            </Link>
          )}
        </div>
      </div>
      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </header>
  );
}
