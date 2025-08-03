import { z } from "zod";

export const orderItemSchema = z.object({
  order: z.string().min(1, "Order ID is required"),
  product: z.string().min(1, "Product ID is required"),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  price: z.number().min(0, "Price must be non-negative"),
}); 