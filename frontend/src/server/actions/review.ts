"use server";

import { revalidatePath } from "next/cache";
import { db } from "@shopeasy/backend/db";
import { getCurrentUser } from "@/server/session";
import { reviewSchema } from "@shopeasy/backend/validators/review";
import { ROUTES } from "@/constants/routes";

export interface ReviewResult {
  success?: boolean;
  error?: string;
}

/**
 * Create or update the current user's review for a product, then recompute the
 * product's aggregate rating (average + count).
 */
export async function submitReview(input: unknown): Promise<ReviewResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "Please sign in to leave a review" };

  const parsed = reviewSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid review" };
  }

  const { productId, rating, comment } = parsed.data;

  const product = await db.product.findUnique({ where: { id: productId } });
  if (!product) return { error: "Product not found" };

  await db.review.upsert({
    where: { userId_productId: { userId: user.id, productId } },
    update: { rating, comment },
    create: { userId: user.id, productId, rating, comment },
  });

  // Recompute aggregate rating from all reviews.
  const agg = await db.review.aggregate({
    where: { productId },
    _avg: { rating: true },
    _count: true,
  });
  await db.product.update({
    where: { id: productId },
    data: {
      rating: agg._avg.rating ?? 0,
      ratingCount: agg._count,
    },
  });

  revalidatePath(ROUTES.productDetail(productId));
  return { success: true };
}

export interface ProductReview {
  id: string;
  rating: number;
  comment: string | null;
  author: string;
  createdAt: string;
}

/** List reviews for a product (newest first). */
export async function getProductReviews(
  productId: number,
): Promise<ProductReview[]> {
  const reviews = await db.review.findMany({
    where: { productId },
    include: { user: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
    take: 20,
  });
  return reviews.map((r) => ({
    id: r.id,
    rating: r.rating,
    comment: r.comment,
    author: r.user.name ?? "Customer",
    createdAt: r.createdAt.toISOString(),
  }));
}
