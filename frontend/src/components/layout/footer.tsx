import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { ShoppingBag, Truck, ShieldCheck, RotateCcw, Mail, MapPin } from "lucide-react";
import { SITE } from "@/config/site";
import { CATEGORIES } from "@shopeasy/backend/categories";
import { ROUTES } from "@/constants/routes";
import { FOOTER } from "@/constants/footer.data";

/* Inline brand glyphs (lucide 1.x dropped brand icons). */
function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.5V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z" />
    </svg>
  );
}
function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.9 2H22l-7 8 8.3 12h-6.5l-5-7.3L9 22H6l7.5-8.6L5.5 2H12l4.5 6.6L18.9 2Zm-1.1 18h1.7L8.3 4H6.5l11.3 16Z" />
    </svg>
  );
}
function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C19.3 5 12 5 12 5s-7.3 0-8.8.5A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8C4.7 19 12 19 12 19s7.3 0 8.8-.5a2.5 2.5 0 0 0 1.8-1.8C23 15.2 23 12 23 12Zm-13 3V9l5.2 3-5.2 3Z" />
    </svg>
  );
}

type Glyph = ComponentType<SVGProps<SVGSVGElement>>;

/** Resolves perk icon names from footer.data.ts to lucide components. */
const PERK_ICONS: Record<string, Glyph> = { Truck, ShieldCheck, RotateCcw };

/** Resolves social glyph keys from footer.data.ts to inline brand icons. */
const SOCIAL_ICONS: Record<string, Glyph> = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  x: XIcon,
  youtube: YoutubeIcon,
};

const SHOP = CATEGORIES.filter((c) => c.value !== "all");

export function Footer() {
  return (
    <footer className="mt-16">
      {/* Trust strip (light) */}
      <div className="border-y bg-card">
        <ul className="container-app grid grid-cols-1 gap-4 py-6 sm:grid-cols-3">
          {FOOTER.perks.map(({ icon, label, sub }) => {
            const Icon = PERK_ICONS[icon];
            return (
              <li key={label} className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold">{label}</span>
                  <span className="block text-sm text-muted-foreground">{sub}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Main footer (dark) */}
      <div className="bg-slate-900 text-slate-300">
        <div className="container-app grid grid-cols-2 gap-8 py-12 md:grid-cols-3 lg:grid-cols-6">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 text-white">
              <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
                <ShoppingBag className="size-5" />
              </span>
              <span className="text-lg font-bold">{SITE.name}</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-slate-400">
              {SITE.description}
            </p>
            <div className="mt-4 space-y-2 text-sm text-slate-400">
              <p className="flex items-center gap-2">
                <Mail className="size-4" /> {FOOTER.contact.email}
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                {FOOTER.contact.address}
              </p>
            </div>
          </div>

          {FOOTER.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                {col.title}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav aria-label="Shop">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SHOP.map((c) => (
                <li key={c.value}>
                  <Link
                    href={`${ROUTES.products}?category=${c.value}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800">
          <div className="container-app flex flex-col items-center justify-between gap-4 py-5 sm:flex-row">
            <p className="text-sm text-slate-400">
              © {new Date().getFullYear()} {SITE.name}. All rights reserved.
            </p>

            <div className="flex items-center gap-3">
              {FOOTER.social.map(({ key, label, href }) => {
                const Icon = SOCIAL_ICONS[key];
                return (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="grid size-9 place-items-center rounded-full bg-slate-800 text-slate-300 transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2" aria-label="Accepted payments">
              {FOOTER.paymentMethods.map((p) => (
                <span
                  key={p}
                  className="rounded bg-white px-2 py-1 text-[10px] font-bold text-slate-700"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
