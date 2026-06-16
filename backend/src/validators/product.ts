import { z } from "zod";

export const createProductSchema = z.object({
  title: z.string().min(3, "Title is too short").max(160),
  description: z.string().min(10, "Description is too short").max(2000),
  price: z.coerce.number().positive("Price must be positive"),
  stock: z.coerce.number().int().min(0).default(100),
  image: z.string().min(1, "Image is required"),
  categoryId: z.string().min(1, "Category is required"),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
