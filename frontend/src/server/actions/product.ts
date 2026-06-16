"use server";

import { revalidatePath } from "next/cache";
import { db } from "@shopeasy/backend/db";
import { isAdmin } from "@/server/session";
import { createProductSchema } from "@shopeasy/backend/validators/product";
import { slugify } from "@shopeasy/backend/slug";
import { ROUTES } from "@/constants/routes";

export interface ProductActionResult {
  success?: boolean;
  productId?: number;
  error?: string;
}

/** Create a product (ADMIN only). */
export async function createProduct(
  input: unknown,
): Promise<ProductActionResult> {
  if (!(await isAdmin())) return { error: "Not authorized" };

  const parsed = createProductSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid product" };
  }

  const { title, description, price, stock, image, categoryId } = parsed.data;

  const category = await db.category.findUnique({ where: { id: categoryId } });
  if (!category) return { error: "Category not found" };

  const product = await db.product.create({
    data: {
      title,
      slug: `${slugify(title)}-${Date.now().toString(36)}`,
      description,
      price,
      stock,
      image,
      categoryId,
    },
  });

  revalidatePath(ROUTES.products);
  revalidatePath(ROUTES.admin);
  return { success: true, productId: product.id };
}

/** Delete a product (ADMIN only). */
export async function deleteProduct(id: number): Promise<ProductActionResult> {
  if (!(await isAdmin())) return { error: "Not authorized" };
  await db.product.delete({ where: { id } });
  revalidatePath(ROUTES.products);
  revalidatePath(ROUTES.admin);
  return { success: true };
}
