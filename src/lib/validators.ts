import { z } from "zod";

import { formatNumber } from "./utils";

export const productSchema = z.object({
  id: z.string(),
  name: z.string().min(3, "Name must be at least 3 characters long"),
  slug: z
    .string()
    .min(3)
    .max(100)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid slug format"),
  category: z.string().min(3).max(100),
  images: z.array(z.string()).min(1, "Product must have at least one image"),
  brand: z.string().min(2).max(100),
  description: z.string().min(10).max(1000),
  stock: z.coerce.number().min(0),
  price: z
    .string()
    .refine((value) => /^\d+(\.\d{2})?$/.test(formatNumber(Number(value))), {
      message: "Invalid price format",
    }),
  rating: z.coerce.number().min(0),
  numReviews: z.coerce.number().min(0),
  isFeatured: z.boolean(),
  banner: z.string().optional(),
});

export const signInSchema = z.object({
  email: z.email("Invalid email").min(1, "Email is required"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be more than 8 characters"),
});
