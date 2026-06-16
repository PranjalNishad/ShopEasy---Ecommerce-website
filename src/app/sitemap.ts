import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { getAllProductIds } from "@/lib/products";
import { ROUTES } from "@/constants/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}${ROUTES.home}`, changeFrequency: "daily", priority: 1 },
    { url: `${base}${ROUTES.products}`, changeFrequency: "daily", priority: 0.9 },
  ];

  const productRoutes: MetadataRoute.Sitemap = getAllProductIds().map((id) => ({
    url: `${base}${ROUTES.productDetail(id)}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
