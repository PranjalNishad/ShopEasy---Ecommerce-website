"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SearchBar } from "./search-bar";
import { CATEGORIES } from "@shopeasy/backend/categories";
import { NAV_LINKS, ROUTES } from "@/constants/routes";
import { SITE } from "@/config/site";

/** Mobile slide-in navigation (search, links, categories, account). */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu">
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[85%] max-w-sm">
        <SheetHeader>
          <SheetTitle>{SITE.name}</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col gap-6 px-4 pb-6">
          <Suspense fallback={<div className="h-10" />}>
            <SearchBar />
          </Suspense>

          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="rounded-lg px-2 py-2.5 font-medium hover:bg-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div>
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Categories
            </p>
            <nav className="flex flex-col gap-1">
              {CATEGORIES.filter((c) => c.value !== "all").map((c) => (
                <Link
                  key={c.value}
                  href={`${ROUTES.products}?category=${c.value}`}
                  onClick={close}
                  className="flex items-center gap-3 rounded-lg px-2 py-2.5 hover:bg-accent"
                >
                  <span aria-hidden="true" className="text-lg">
                    {c.icon}
                  </span>
                  {c.label}
                </Link>
              ))}
            </nav>
          </div>

          <Button asChild onClick={close} className="w-full">
            <Link href={ROUTES.login}>Sign in</Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
