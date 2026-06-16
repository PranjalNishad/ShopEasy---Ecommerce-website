import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { SITE } from "@/config/site";
import { ROUTES } from "@/constants/routes";

/** Centered, minimal shell for authentication pages. */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-muted/40 px-4 py-12">
      <Link
        href={ROUTES.home}
        className="mb-8 flex items-center gap-2"
        aria-label={`${SITE.name} home`}
      >
        <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
          <ShoppingBag className="size-5" />
        </span>
        <span className="text-xl font-bold">{SITE.name}</span>
      </Link>
      <div className="w-full max-w-md rounded-2xl border bg-card p-8 shadow-[var(--shadow-card)]">
        {children}
      </div>
    </main>
  );
}
