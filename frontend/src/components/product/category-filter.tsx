"use client";

import Link from "next/link";
import { CATEGORIES } from "@shopeasy/backend/categories";
import { ROUTES } from "@/constants/routes";
import type { CategoryFilter } from "@shopeasy/backend/types";
import { cn } from "@/lib/utils";

/** Category pills that drive the `?category=` query param. */
export function CategoryFilterBar({ active }: { active: CategoryFilter }) {
  return (
    <nav
      aria-label="Product categories"
      className="flex flex-wrap gap-2"
    >
      {CATEGORIES.map((c) => {
        const isActive = c.value === active;
        const href =
          c.value === "all"
            ? ROUTES.products
            : `${ROUTES.products}?category=${c.value}`;
        return (
          <Link
            key={c.value}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              isActive
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-accent",
            )}
          >
            {c.label}
          </Link>
        );
      })}
    </nav>
  );
}
