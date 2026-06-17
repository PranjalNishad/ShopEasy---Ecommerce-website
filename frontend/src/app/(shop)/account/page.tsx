import type { Metadata } from "next";
import Link from "next/link";
import { Package, Shield } from "lucide-react";
import { auth } from "@/server/auth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { ACCOUNT } from "@/constants/account.data";

export const metadata: Metadata = {
  title: ACCOUNT.pageTitle,
  robots: { index: false, follow: false },
};

export default async function AccountPage() {
  const session = await auth();
  const user = session!.user; // middleware guarantees a session here

  return (
    <section className="container-app max-w-3xl py-10">
      <h1 className="text-2xl font-bold sm:text-3xl">{ACCOUNT.heading}</h1>

      <div className="mt-6 rounded-xl border bg-card p-6">
        <div className="flex items-center gap-4">
          <span className="grid size-14 place-items-center rounded-full bg-primary/10 text-xl font-bold text-primary">
            {(user.name ?? user.email ?? "?").charAt(0).toUpperCase()}
          </span>
          <div>
            <p className="text-lg font-semibold">{user.name ?? ACCOUNT.nameFallback}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
          {user.role === "ADMIN" && (
            <Badge className="ml-auto gap-1">
              <Shield className="size-3" /> {ACCOUNT.adminBadge}
            </Badge>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Link
          href={ROUTES.orders}
          className="flex items-center gap-3 rounded-xl border bg-card p-5 transition-colors hover:bg-accent"
        >
          <Package className="size-6 text-primary" />
          <span>
            <span className="block font-semibold">{ACCOUNT.cards.orders.title}</span>
            <span className="block text-sm text-muted-foreground">
              {ACCOUNT.cards.orders.description}
            </span>
          </span>
        </Link>
        {user.role === "ADMIN" && (
          <Link
            href={ROUTES.admin}
            className="flex items-center gap-3 rounded-xl border bg-card p-5 transition-colors hover:bg-accent"
          >
            <Shield className="size-6 text-primary" />
            <span>
              <span className="block font-semibold">{ACCOUNT.cards.admin.title}</span>
              <span className="block text-sm text-muted-foreground">
                {ACCOUNT.cards.admin.description}
              </span>
            </span>
          </Link>
        )}
      </div>

      <Button asChild variant="outline" className="mt-6">
        <Link href={ROUTES.products}>{ACCOUNT.continueCta}</Link>
      </Button>
    </section>
  );
}
