// src/views/orders/schema.js
import { z } from "zod";

export const orderSchema = z.object({
  products: z.string().min(1, "At least one product is required"),
  status: z.string().min(1, "Status is required"),
});