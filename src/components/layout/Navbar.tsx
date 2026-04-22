"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { ShoppingCart, User, LogOut, Search, UserCircle } from "lucide-react";
import { CartDrawer } from "@/features/cart/components/CartDrawer";
import { useCartStore } from "@/features/cart/store/cartStore";

export function Navbar() {
  const { data: session } = useSession();
  const userEmail = session?.user?.email;
  const totalItems = useCartStore((state) => state.totalItems);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="shrink-0 text-xl font-bold tracking-tight text-indigo-700 transition-colors hover:text-indigo-900"
          >
            NovaCart
          </Link>

          {/* Desktop Search */}
          <form
            action="/products"
            className="hidden w-full max-w-sm lg:flex lg:max-w-md"
          >
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <input
                name="search"
                type="text"
                placeholder="Search products..."
                className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm outline-none transition-all focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </form>

          {/* Right Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Mobile Search Icon */}
            <Link
              href="/products"
              className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600 lg:hidden"
              aria-label="Search products"
            >
              <Search className="h-5 w-5" />
            </Link>

            {/* Cart Button */}
            <button
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
              onClick={() => setDrawerOpen(true)}
              aria-label="View shopping cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </button>

            {/* Auth Actions */}
            {userEmail ? (
              <div className="flex items-center gap-1 border-l border-gray-200 ml-1 pl-2 sm:pl-3">
                <Link
                  href="/account"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
                  title={`Account: ${userEmail}`}
                  aria-label="My account"
                >
                  <UserCircle className="h-5 w-5" />
                </Link>
                <button
                  className="flex h-10 w-10 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-red-50 hover:text-red-500"
                  onClick={() => signOut({ callbackUrl: "/" })}
                  title="Logout"
                  aria-label="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="ml-1 flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-all hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              >
                <User className="h-4 w-4" />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </header>
  );
}
