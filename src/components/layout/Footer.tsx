import { Link } from "react-router-dom";
import { Icon } from "@/components/ui";
import { SITE } from "@/config/site";
import { SHOWCASE_CATEGORIES } from "@/constants/categories";
import { ROUTES } from "@/constants/routes";

const FEATURES = [
  { icon: "truck", label: "Free shipping" },
  { icon: "shield", label: "Secure payment" },
  { icon: "refresh", label: "Easy returns" },
] as const;

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="container-app py-12">
        {/* Trust strip */}
        <ul className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {FEATURES.map((f) => (
            <li
              key={f.label}
              className="flex items-center gap-3 rounded-xl border border-line bg-bg px-4 py-3"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-primary-soft text-primary">
                <Icon name={f.icon} size={20} />
              </span>
              <span className="font-medium text-content">{f.label}</span>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-fg">
                <Icon name="bag" size={20} />
              </span>
              <span className="text-lg font-bold text-content">
                {SITE.name}
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted">
              {SITE.description}
            </p>
          </div>

          <nav aria-label="Shop">
            <h3 className="mb-3 text-sm font-semibold text-content">Shop</h3>
            <ul className="space-y-2 text-sm text-muted">
              {SHOWCASE_CATEGORIES.map((c) => (
                <li key={c.value}>
                  <Link
                    to={`${ROUTES.home}?category=${c.value}`}
                    className="hover:text-primary"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="mb-3 text-sm font-semibold text-content">Company</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href="#" className="hover:text-primary">About us</a></li>
              <li><a href="#" className="hover:text-primary">Careers</a></li>
              <li><a href="#" className="hover:text-primary">Contact</a></li>
            </ul>
          </nav>

          <nav aria-label="Support">
            <h3 className="mb-3 text-sm font-semibold text-content">Support</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href="#" className="hover:text-primary">Help center</a></li>
              <li><a href="#" className="hover:text-primary">Shipping</a></li>
              <li><a href="#" className="hover:text-primary">Returns</a></li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-line pt-6 text-center text-sm text-muted">
          © {new Date().getFullYear()} {SITE.name}. {SITE.tagline}.
        </div>
      </div>
    </footer>
  );
}
