export type CategoryKey = "electronics" | "clothing" | "books" | "home" | "sports";

export interface Category {
  id: string;
  name: string;
  slug: CategoryKey;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: CategoryKey;
  image: string;
  rating: number;
  reviewCount: number;
  stock: number;
  isFeatured: boolean;
}

export interface CartItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  stock: number;
}

export interface Address {
  name: string;
  street: string;
  city: string;
  zip: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  address: Address;
  paymentMethod: string;
  total: number;
  status: "confirmed";
  createdAt: string;
}
