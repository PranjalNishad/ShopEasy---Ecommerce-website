import productsData from "@/data/products.json";
import { APP } from "@/constants/app";
import type { Product } from "@/types";

/**
 * Data-access layer for products. Today this reads the bundled JSON, but the
 * async signature means swapping in a real API later requires no caller changes.
 */
const products = productsData as Product[];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Fetch the full product catalog (simulated latency for loading states). */
export const getProducts = async (): Promise<Product[]> => {
  await delay(APP.loadingDelayMs);
  return products;
};

/** Fetch a single product by id, or `null` if not found. */
export const getProductById = async (
  id: number,
): Promise<Product | null> => {
  await delay(APP.loadingDelayMs);
  return products.find((p) => p.id === id) ?? null;
};
