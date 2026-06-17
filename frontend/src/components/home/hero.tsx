import Link from "next/link";
import { Tag, ShoppingBag, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { HERO } from "@/constants/hero.data";
import { CATEGORIES } from "@shopeasy/backend/categories";

/** Resolves perk icon names from hero.data.ts to lucide components. */
const PERK_ICONS = { Truck, ShieldCheck, RotateCcw } as const;

const FLOATING = CATEGORIES.filter((c) => c.value !== "all").slice(
  0,
  HERO.floatingCategoryCount,
);

/** Landing hero: headline, CTAs, perks, floating category quick-picks. */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero text-white">
      <div className="container-app grid items-center gap-10 py-16 md:py-20 lg:grid-cols-2 lg:gap-16">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium backdrop-blur">
            <Tag className="size-4" /> {HERO.badge}
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            {HERO.title}
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-lg text-white/85 lg:mx-0">
            {HERO.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button asChild size="lg" variant="secondary">
              <Link href={HERO.primaryCta.href}>
                <ShoppingBag className="size-4" /> {HERO.primaryCta.label}
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent text-white hover:bg-white/15 hover:text-white"
            >
              <Link href={HERO.secondaryCta.href}>{HERO.secondaryCta.label}</Link>
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 lg:justify-start">
            {HERO.perks.map(({ icon, label }) => {
              const Icon = PERK_ICONS[icon];
              return (
                <li key={label} className="flex items-center gap-2 text-sm text-white/90">
                  <Icon className="size-4" />
                  {label}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative hidden h-80 lg:block">
          {FLOATING.map((c, i) => (
            <Link
              key={c.value}
              href={`${ROUTES.products}?category=${c.value}`}
              style={{ animationDelay: `${i * 1.2}s` }}
              className={[
                "absolute flex w-56 animate-float items-center gap-3 rounded-2xl bg-card p-4 text-card-foreground shadow-[var(--shadow-xl)]",
                i === 0 ? "left-2 top-4" : "",
                i === 1 ? "right-0 top-1/2" : "",
                i === 2 ? "bottom-2 left-16" : "",
              ].join(" ")}
            >
              <span className="grid size-12 place-items-center rounded-full bg-primary/10 text-2xl">
                {c.icon}
              </span>
              <span>
                <span className="block font-semibold">{c.label}</span>
                <span className="block text-sm text-muted-foreground">
                  {c.tagline}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
