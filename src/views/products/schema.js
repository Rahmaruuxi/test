// src/views/products/schema.js
import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  price: z.number().min(0, "Price must be positive"),
  description: z.string().optional(),
  stock: z.number().min(0, "Stock must be zero or more"),
  category: z.string().min(1, "Category is required"),
});