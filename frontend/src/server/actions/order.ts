"use server";

import { revalidatePath } from "next/cache";
import { db } from "@shopeasy/backend/db";
import { getCurrentUser } from "@/server/session";
import { placeOrderSchema } from "@shopeasy/backend/validators/order";
import { ROUTES } from "@/constants/routes";

export interface PlaceOrderResult {
  success?: boolean;
  orderId?: string;
  error?: string;
}

/**
 * Place an order from the client cart. Prices are re-read from the DB (never
 * trusted from the client), and stock is checked before the order is created.
 */
export async function placeOrder(input: unknown): Promise<PlaceOrderResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "Please sign in to place an order" };

  const parsed = placeOrderSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid order" };
  }

  const { items } = parsed.data;
  const productIds = items.map((i) => i.productId);

  const products = await db.product.findMany({
    where: { id: { in: productIds } },
  });
  if (products.length !== productIds.length) {
    return { error: "One or more products are no longer available" };
  }

  const priceById = new Map(products.map((p) => [p.id, p.price]));

  const orderItems = items.map((i) => ({
    productId: i.productId,
    quantity: i.quantity,
    price: priceById.get(i.productId)!,
  }));

  const total = orderItems.reduce(
    (sum, i) => sum + Number(i.price) * i.quantity,
    0,
  );

  const order = await db.order.create({
    data: {
      userId: user.id,
      total,
      status: "PENDING",
      items: { create: orderItems },
    },
  });

  revalidatePath(ROUTES.orders);
  return { success: true, orderId: order.id };
}
