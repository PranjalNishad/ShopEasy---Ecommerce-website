import { Link, useNavigate } from "react-router-dom";
import { Button, Icon } from "@/components/ui";
import { ROUTES } from "@/constants/routes";
import { SHOWCASE_CATEGORIES } from "@/constants/categories";
import type { CategoryFilter } from "@/types";

const PERKS = [
  { icon: "truck", label: "Free Shipping" },
  { icon: "shield", label: "Secure Payment" },
  { icon: "refresh", label: "Easy Returns" },
] as const;

/** Landing hero: headline, CTA, perks, and floating category quick-picks. */
export function Hero() {
  const navigate = useNavigate();
  const goCategory = (value: CategoryFilter) =>
    navigate(`${ROUTES.home}?category=${value}`);

  return (
    <section className="relative overflow-hidden bg-hero text-white">
      <div className="container-app grid items-center gap-10 py-16 md:py-20 lg:grid-cols-2 lg:gap-16">
        {/* Copy */}
        <div className="animate-fade-in-up text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium backdrop-blur">
            <Icon name="tag" size={16} /> Up to 40% off this week
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Find products that match your style
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-lg text-white/85 lg:mx-0">
            Discover quality products at unbeatable prices. Shop with confidence
            and style.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate(ROUTES.home)}
              leftIcon={<Icon name="bag" size={18} />}
            >
              Shop Now
            </Button>
            <Link
              to={`${ROUTES.home}?category=electronics`}
              className="inline-flex h-12 items-center gap-2 rounded-lg border-2 border-white/40 px-7 font-semibold text-white backdrop-blur transition hover:bg-white/15"
            >
              <Icon name="menu" size={18} /> Browse Categories
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 lg:justify-start">
            {PERKS.map((p) => (
              <li key={p.label} className="flex items-center gap-2 text-sm text-white/90">
                <Icon name={p.icon} size={18} />
                {p.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Floating category cards */}
        <div className="relative hidden h-80 lg:block" aria-hidden="false">
          {SHOWCASE_CATEGORIES.map((c, i) => (
            <button
              key={c.value}
              onClick={() => goCategory(c.value)}
              style={{ animationDelay: `${i * 1.2}s` }}
              className={[
                "absolute flex w-56 animate-float items-center gap-3 rounded-2xl bg-surface p-4 text-left shadow-xl",
                i === 0 ? "left-2 top-4" : "",
                i === 1 ? "right-0 top-1/2" : "",
                i === 2 ? "bottom-2 left-16" : "",
              ].join(" ")}
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-primary-soft text-2xl">
                {c.icon}
              </span>
              <span>
                <span className="block font-semibold text-content">
                  {c.label}
                </span>
                <span className="block text-sm text-muted">{c.tagline}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
