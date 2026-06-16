import { Suspense } from "react";
import Link from "next/link";
import { ShoppingBag, User } from "lucide-react";
import { SITE } from "@/config/site";
import { NAV_LINKS, ROUTES } from "@/constants/routes";
import { SearchBar } from "./search-bar";
import { CartBadge } from "./cart-badge";
import { MobileNav } from "./mobile-nav";
import { UserMenu } from "./user-menu";
import { Button } from "@/components/ui/button";
import { auth } from "@/server/auth";

/** Sticky storefront header: brand, search, nav, account, cart, mobile menu. */
export async function Navbar() {
  const session = await auth();
  const user = session?.user;
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="container-app flex h-[var(--header-height)] items-center gap-3">
        <Link
          href={ROUTES.home}
          className="flex shrink-0 items-center gap-2"
          aria-label={`${SITE.name} home`}
        >
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
            <ShoppingBag className="size-5" />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-lg font-bold">{SITE.name}</span>
            <span className="block text-xs text-muted-foreground">
              {SITE.tagline}
            </span>
          </span>
        </Link>

        <Suspense
          fallback={<div className="mx-2 hidden h-10 max-w-xl flex-1 md:block" />}
        >
          <SearchBar className="mx-2 hidden max-w-xl flex-1 md:block" />
        </Suspense>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Button key={link.href} asChild variant="ghost">
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
          {user ? (
            <UserMenu name={user.name} email={user.email} role={user.role} />
          ) : (
            <Button asChild variant="ghost" size="icon" aria-label="Sign in">
              <Link href={ROUTES.login}>
                <User className="size-5" />
              </Link>
            </Button>
          )}
          <CartBadge />
        </nav>

        <div className="ml-auto flex items-center gap-1 md:hidden">
          <CartBadge />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
