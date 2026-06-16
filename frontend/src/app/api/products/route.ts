import { NextResponse, type NextRequest } from "next/server";
import { getProducts } from "@shopeasy/backend/products";
import { createProduct } from "@/server/actions/product";
import type { CategoryFilter } from "@shopeasy/backend/types";

/** GET /api/products?category=&q= — public product listing. */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = (searchParams.get("category") ?? "all") as CategoryFilter;
  const q = searchParams.get("q") ?? "";

  const products = await getProducts({ category, q });
  return NextResponse.json({ products, count: products.length });
}

/** POST /api/products — create a product (ADMIN; auth enforced in the action). */
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const result = await createProduct(body);
  if (result.error) {
    const status = result.error === "Not authorized" ? 403 : 400;
    return NextResponse.json({ error: result.error }, { status });
  }
  return NextResponse.json(result, { status: 201 });
}
