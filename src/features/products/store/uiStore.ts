"use client";

import { create } from "zustand";

interface UIStoreState {
  viewMode: "grid" | "list";
  sortBy: "price_asc" | "price_desc" | "rating" | "newest";
  filters: {
    category: string;
    minPrice: number;
    maxPrice: number;
    minRating: number;
  };
  searchQuery: string;
  setViewMode: (viewMode: "grid" | "list") => void;
  setSortBy: (sortBy: "price_asc" | "price_desc" | "rating" | "newest") => void;
  setFilters: (filters: Partial<UIStoreState["filters"]>) => void;
  setSearchQuery: (searchQuery: string) => void;
}

export const useUIStore = create<UIStoreState>((set) => ({
  viewMode: "grid",
  sortBy: "newest",
  filters: {
    category: "",
    minPrice: 0,
    maxPrice: 5000,
    minRating: 0,
  },
  searchQuery: "",
  setViewMode: (viewMode) => set({ viewMode }),
  setSortBy: (sortBy) => set({ sortBy }),
  setFilters: (filters) =>
    set((state) => ({
      filters: {
        ...state.filters,
        ...filters,
      },
    })),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
}));
