import { z } from "zod";

export const categoryKeySchema = z.enum(["electronics", "clothing", "books", "home", "sports"]);
export const sortBySchema = z.enum(["price_asc", "price_desc", "rating", "newest"]);

export const productQueryInputSchema = z
  .object({
    category: categoryKeySchema.optional(),
    search: z.string().optional(),
    sort: sortBySchema.optional(),
  })
  .optional();

export const idInputSchema = z.object({
  id: z.string().min(1),
});

export const userIdInputSchema = z.object({
  userId: z.string().min(1),
});

export const cartItemSchema = z.object({
  productId: z.string().min(1),
  name: z.string().min(1),
  image: z.string().min(1),
  price: z.number().nonnegative(),
  quantity: z.number().int().positive(),
  stock: z.number().int().nonnegative(),
});

export const addressSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  street: z.string().min(4, "Street must be at least 4 characters."),
  city: z.string().min(2, "City must be at least 2 characters."),
  zip: z.string().min(3, "ZIP must be at least 3 characters."),
});

export const createOrderInputSchema = z.object({
  items: z.array(cartItemSchema).min(1, "Cart must have at least one item."),
  address: addressSchema,
  paymentMethod: z.string().min(2, "Please select a valid payment method."),
  total: z.number().positive("Order total must be greater than zero."),
});

export type AddressInput = z.infer<typeof addressSchema>;
export type CreateOrderInput = z.infer<typeof createOrderInputSchema>;
export type ProductQueryInput = z.infer<typeof productQueryInputSchema>;
