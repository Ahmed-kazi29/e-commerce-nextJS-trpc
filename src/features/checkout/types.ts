export interface CheckoutAddress {
  name: string;
  street: string;
  city: string;
  zip: string;
}

export interface CheckoutPayload {
  items: {
    productId: string;
    name: string;
    image: string;
    price: number;
    quantity: number;
    stock: number;
  }[];
  address: CheckoutAddress;
  paymentMethod: string;
  total: number;
}
