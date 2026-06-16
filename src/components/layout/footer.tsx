import Link from "next/link";
import { ShoppingBag, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { SITE } from "@/config/site";
import { CATEGORIES } from "@/constants/categories";
import { ROUTES } from "@/constants/routes";

const PERKS = [
  { icon: Truck, label: "Free shipping" },
  { icon: ShieldCheck, label: "Secure payment" },
  { icon: RotateCcw, label: "Easy returns" },
];

const SHOP = CATEGORIES.filter((c) => c.value !== "all");

export function Footer() {
  return (
    <footer className="mt-16 border-t bg-card">
      <div className="container-app py-12">
        <ul className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {PERKS.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-xl border bg-background px-4 py-3"
            >
              <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <span className="font-medium">{label}</span>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
                <ShoppingBag className="size-5" />
              </span>
              <span className="text-lg font-bold">{SITE.name}</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              {SITE.description}
            </p>
          </div>

          <nav aria-label="Shop">
            <h3 className="mb-3 text-sm font-semibold">Shop</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {SHOP.map((c) => (
                <li key={c.value}>
                  <Link
                    href={`${ROUTES.products}?category=${c.value}`}
                    className="hover:text-primary"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="mb-3 text-sm font-semibold">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">About us</a></li>
              <li><a href="#" className="hover:text-primary">Careers</a></li>
              <li><a href="#" className="hover:text-primary">Contact</a></li>
            </ul>
          </nav>

          <nav aria-label="Support">
            <h3 className="mb-3 text-sm font-semibold">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Help center</a></li>
              <li><a href="#" className="hover:text-primary">Shipping</a></li>
              <li><a href="#" className="hover:text-primary">Returns</a></li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {SITE.name}. {SITE.tagline}.
        </div>
      </div>
    </footer>
  );
}
