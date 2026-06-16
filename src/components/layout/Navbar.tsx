import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Badge, Button, Drawer, Icon, Input } from "@/components/ui";
import { CATEGORIES } from "@/constants/categories";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/config/site";
import { useCart } from "@/context/cart";
import type { CategoryFilter } from "@/types";

/** Build a home URL carrying the current category/query filter. */
const homeWith = (params: { category?: CategoryFilter; q?: string }) => {
  const sp = new URLSearchParams();
  if (params.category && params.category !== "all")
    sp.set("category", params.category);
  if (params.q) sp.set("q", params.q);
  const qs = sp.toString();
  return qs ? `${ROUTES.home}?${qs}` : ROUTES.home;
};

export function Navbar() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { totalItems } = useCart();

  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const [catOpen, setCatOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const catRef = useRef<HTMLDivElement>(null);

  // Keep the field in sync if the URL query changes elsewhere.
  useEffect(() => setSearch(searchParams.get("q") ?? ""), [searchParams]);

  // Close the categories dropdown on outside click.
  useEffect(() => {
    if (!catOpen) return;
    const onClick = (e: MouseEvent) => {
      if (catRef.current && !catRef.current.contains(e.target as Node))
        setCatOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [catOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(homeWith({ q: search.trim() }));
  };

  const pickCategory = (value: CategoryFilter) => {
    setCatOpen(false);
    setDrawerOpen(false);
    navigate(homeWith({ category: value }));
  };

  return (
    <header className="sticky top-0 z-[var(--z-sticky)] border-b border-line bg-surface/90 backdrop-blur">
      <div className="container-app flex h-[var(--header-height)] items-center gap-3">
        {/* Brand */}
        <Link
          to={ROUTES.home}
          className="flex shrink-0 items-center gap-2"
          aria-label={`${SITE.name} home`}
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-fg">
            <Icon name="bag" size={22} />
          </span>
          <span className="hidden sm:block leading-tight">
            <span className="block text-lg font-bold text-content">
              {SITE.name}
            </span>
            <span className="block text-xs text-muted">{SITE.tagline}</span>
          </span>
        </Link>

        {/* Search */}
        <form
          onSubmit={submitSearch}
          className="hidden flex-1 md:block"
          role="search"
        >
          <label htmlFor="navbar-search" className="sr-only">
            Search products
          </label>
          <Input
            id="navbar-search"
            type="search"
            placeholder="Search for products, brands and more"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftSlot={<Icon name="search" size={18} className="text-muted" />}
          />
        </form>

        {/* Desktop nav */}
        <nav className="ml-auto hidden items-center gap-1 md:flex">
          <div ref={catRef} className="relative">
            <Button
              variant="ghost"
              onClick={() => setCatOpen((v) => !v)}
              aria-expanded={catOpen}
              aria-haspopup="menu"
              rightIcon={<Icon name="chevron-down" size={16} />}
            >
              Categories
            </Button>
            {catOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 min-w-48 overflow-hidden rounded-xl border border-line bg-surface py-1 shadow-lg"
              >
                {CATEGORIES.map((c) => (
                  <button
                    key={c.value}
                    role="menuitem"
                    onClick={() => pickCategory(c.value)}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-content hover:bg-surface-muted cursor-pointer"
                  >
                    <span aria-hidden="true">{c.icon}</span>
                    {c.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <CartButton count={totalItems} onClick={() => navigate(ROUTES.cart)} />
        </nav>

        {/* Mobile actions */}
        <div className="ml-auto flex items-center gap-1 md:hidden">
          <CartButton count={totalItems} onClick={() => navigate(ROUTES.cart)} />
          <Button
            variant="ghost"
            aria-label="Open menu"
            className="!px-0 w-11"
            onClick={() => setDrawerOpen(true)}
          >
            <Icon name="menu" />
          </Button>
        </div>
      </div>

      {/* Mobile drawer */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={SITE.name}
        side="left"
      >
        <form onSubmit={submitSearch} role="search" className="mb-6">
          <label htmlFor="drawer-search" className="sr-only">
            Search products
          </label>
          <Input
            id="drawer-search"
            type="search"
            placeholder="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftSlot={<Icon name="search" size={18} className="text-muted" />}
          />
        </form>
        <p className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-muted">
          Categories
        </p>
        <nav className="flex flex-col">
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => pickCategory(c.value)}
              className="flex items-center gap-3 rounded-lg px-2 py-3 text-left text-content hover:bg-surface-muted cursor-pointer"
            >
              <span aria-hidden="true" className="text-lg">
                {c.icon}
              </span>
              {c.label}
            </button>
          ))}
        </nav>
      </Drawer>
    </header>
  );
}

function CartButton({
  count,
  onClick,
}: {
  count: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative grid h-11 w-11 place-items-center rounded-full text-content hover:bg-surface-muted cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--c-ring)]"
      aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
    >
      <Icon name="cart" size={22} />
      {count > 0 && (
        <Badge
          tone="accent"
          className="absolute -right-1 -top-1 min-w-5 justify-center px-1 py-0 text-[11px]"
        >
          <span aria-live="polite">{count}</span>
        </Badge>
      )}
    </button>
  );
}
