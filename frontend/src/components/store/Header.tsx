import { useEffect, useState } from "react";
import {
  ChevronDown,
  Gift,
  Heart,
  Mail,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  Truck,
  User,
  Package,
  BadgeCheck,
  Globe,
  X,
} from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { shopCategories as staticCategories, site } from "@/data/products";
import { useAuth } from "./auth";
import { useCart } from "./cart";
import { Countdown } from "./Countdown";
import { useStoreConfig } from "./StoreConfig";

const iconMap = {
  gift: Gift,
  truck: Truck,
  package: Package,
  "badge-check": BadgeCheck,
} as const;

type NavLink = {
  label: string;
  href?: string;
  items?: { label: string; href: string }[];
};

const staticAnnouncements = [
  { icon: Gift, text: "Monthly Deals & Discounts", href: "/shop?collection=sale-offers" },
  { icon: Truck, text: "Free delivery on furniture orders", href: "/faqs#delivery" },
  { icon: Package, text: "Sofas, beds, wardrobes & more", href: "/shop" },
  { icon: BadgeCheck, text: "15-year warranty on sofa frames", href: "/faqs#warranty" },
];

const staticNav: NavLink[] = [
  {
    label: "Deals & Promotions",
    href: "/shop?collection=sale-offers",
    items: [
      { label: "Sale & Offers", href: "/shop?collection=sale-offers" },
      { label: "Royal Collection", href: "/shop?collection=royal-collection" },
      { label: "Clearance", href: "/shop?collection=sale-offers" },
    ],
  },
  {
    label: "Trending Collections",
    href: "/shop",
    items: [
      { label: "Sofa Sets", href: "/shop?collection=sofa-sets" },
      { label: "L Shape Sofas", href: "/shop?collection=l-shape-sofas" },
      { label: "Corner Sofas", href: "/shop?collection=corner-sofas" },
    ],
  },
  {
    label: "All Collections",
    href: "/shop",
    items: [
      { label: "Beds", href: "/shop?collection=beds" },
      { label: "Wardrobes", href: "/shop?collection=wardrobes" },
      { label: "Dining Sets", href: "/shop?collection=dining-sets" },
      { label: "TV Racks", href: "/shop?collection=tv-racks" },
    ],
  },
  { label: "About Us", href: "/about" },
  {
    label: "Shop by Room",
    href: "/shop",
    items: [
      { label: "Living Room", href: "/shop?category=Sofa" },
      { label: "Bedroom", href: "/shop?category=Bed" },
      { label: "Dining Room", href: "/shop?category=Dining%20Table" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const staticUtilityLinks: NavLink[] = [
  { label: "Track Order", href: "/orders" },
  { label: "FAQs", href: "/faqs" },
  { label: "Store Locator", href: "/store-locator" },
  { label: "Help & Support", href: "/help" },
];

export type SearchState = { query: string; category: string };

export function Header({
  search,
  onSearch,
}: {
  search: SearchState;
  onSearch: (s: SearchState) => void;
}) {
  const { count, setOpen, wishlist } = useCart();
  const { user } = useAuth();
  const { config } = useStoreConfig();
  const [menu, setMenu] = useState(false);
  const [draft, setDraft] = useState(search.query);
  const [currency, setCurrency] = useState<"NPR" | "USD">("NPR");

  const navigation = config?.navigation;
  const nav = (navigation?.main?.length ? navigation.main : staticNav).map((item) =>
    item.label === "All Collections" && config?.collections?.length
      ? {
          ...item,
          items: config.collections.map((collection) => ({
            label: collection.name,
            href: `/shop?collection=${encodeURIComponent(collection.slug)}`,
          })),
        }
      : item,
  );
  const utilityLinks = navigation?.utility?.length ? navigation.utility : staticUtilityLinks;
  const categories = config?.categories?.length ? config.categories : staticCategories;
  const announcements = navigation?.announcements?.length
    ? navigation.announcements.map((item) => ({
        icon: iconMap[item.icon as keyof typeof iconMap] ?? Gift,
        text: item.label,
        href: item.href ?? "/shop",
      }))
    : staticAnnouncements;
  const contactEmail = config?.footer?.contact?.email || site.email;
  const contactPhone = config?.footer?.contact?.phone || site.phone;
  const contactPhoneHref = site.phoneHref || `tel:${contactPhone.replace(/\s+/g, "")}`;
  const promoStrip = navigation?.promoStrip;
  const showPromoStrip = promoStrip?.enabled !== false && (promoStrip?.text || !navigation);

  useEffect(() => {
    setCurrency(window.localStorage.getItem("luxsofa-currency") === "USD" ? "USD" : "NPR");
  }, []);

  const chooseCurrency = (next: "NPR" | "USD") => {
    window.localStorage.setItem("luxsofa-currency", next);
    setCurrency(next);
    window.location.reload();
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ ...search, query: draft });
    document.getElementById("best-sellers")?.scrollIntoView({ behavior: "smooth" });
  };

  const searchForm = (
    <form
      onSubmit={submit}
      role="search"
      className="flex h-10 w-full items-center overflow-hidden rounded-md border border-border bg-background transition-colors focus-within:border-brand"
    >
      <label className="sr-only" htmlFor="cat-select">
        Category
      </label>
      <select
        id="cat-select"
        value={search.category}
        onChange={(e) => onSearch({ ...search, category: e.target.value })}
        className="h-full max-w-32 shrink-0 cursor-pointer border-r border-border bg-muted px-2 text-xs font-medium text-foreground outline-hidden"
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c.slug} value={c.name}>
            {c.name}
          </option>
        ))}
      </select>
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Search sofas, beds, wardrobes…"
        aria-label="Search products"
        className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-hidden placeholder:text-muted-foreground"
      />
      {draft && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            setDraft("");
            onSearch({ ...search, query: "" });
          }}
          className="px-1 text-muted-foreground hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      )}
      <button
        type="submit"
        aria-label="Search"
        className="flex h-full w-10 shrink-0 items-center justify-center text-foreground transition-colors hover:text-brand"
      >
        <Search className="size-4" />
      </button>
    </form>
  );

  const iconBtn =
    "relative inline-flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted hover:text-brand";

  return (
    <header>
      {/* Announcement bar */}
      <div className="overflow-hidden bg-topbar text-brand-foreground">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0" aria-hidden={k === 1}>
              {[...announcements, ...announcements].map((a, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 px-8 py-2 text-[11px] font-semibold tracking-wide"
                >
                  <a href={a.href} className="flex items-center gap-2 hover:opacity-80">
                    <a.icon className="size-3.5" /> {a.text}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Main header */}
      <div className="border-b border-border bg-background">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-6">
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3 lg:gap-8">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMenu(true)}
                className="inline-flex h-10 items-center gap-1.5 rounded-md bg-brand px-3 text-xs font-semibold text-brand-foreground shadow-card transition hover:opacity-90"
              >
                <Menu className="size-4" /> <span className="hidden sm:inline">Menu</span>
              </button>
              <a
                href="/"
                className="font-display text-xl font-extrabold italic tracking-tight text-foreground sm:text-2xl"
              >
                {navigation?.logo || site.name}
                <span className="ml-0.5 inline-block size-2 rounded-full bg-brand align-super" />
              </a>
            </div>
            <div className="hidden max-w-xl md:block">{searchForm}</div>
            <div className="flex items-center justify-end gap-0.5">
              {navigation?.showWishlist !== false && (
                <button
                  className={iconBtn}
                  aria-label="Wishlist"
                  onClick={() => (window.location.href = "/wishlist")}
                >
                  <Heart className="size-[18px]" />
                  {user && wishlist.length > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-sale text-[10px] font-bold text-sale-foreground">
                      {wishlist.length}
                    </span>
                  )}
                </button>
              )}
              {navigation?.showAccount !== false && (
                <button
                  className={`${iconBtn} hidden sm:inline-flex`}
                  aria-label={user ? "My account" : "Sign in"}
                  onClick={() => (window.location.href = user ? "/profile" : "/login")}
                >
                  <User className="size-[18px]" />
                </button>
              )}
              {navigation?.showCart !== false && (
                <button className={iconBtn} aria-label="Open cart" onClick={() => setOpen(true)}>
                  <ShoppingCart className="size-[18px]" />
                  {user && (
                    <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-brand-foreground">
                      {count}
                    </span>
                  )}
                </button>
              )}
            </div>
          </div>
          <div className="pb-3 md:hidden">{searchForm}</div>

          <nav
            className="hidden flex-wrap justify-center gap-x-5 gap-y-2 pb-3 lg:flex"
            aria-label="Main"
          >
            {nav.map((n, i) =>
              n.items?.length ? (
                <DropdownMenu key={n.label}>
                  <DropdownMenuTrigger
                    className={`inline-flex items-center gap-1 text-[13px] font-semibold transition-colors hover:text-brand ${i === 0 ? "text-brand underline underline-offset-4" : "text-foreground"}`}
                  >
                    {n.label} <ChevronDown className="size-3.5" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {n.items.map((it) => (
                      <DropdownMenuItem
                        key={it.label}
                        onSelect={() => (window.location.href = it.href)}
                      >
                        {it.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <a
                  key={n.label}
                  href={n.href || "/shop"}
                  className="text-[13px] font-semibold text-foreground transition-colors hover:text-brand"
                >
                  {n.label}
                </a>
              ),
            )}
          </nav>
        </div>
      </div>

      {/* Utility row */}
      <div className="hidden border-b border-border bg-background md:block">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-2 text-[11px] text-muted-foreground lg:px-6">
          <div className="flex gap-4">
            {utilityLinks.map((l) => (
              <a key={l.label} href={l.href} className="transition-colors hover:text-brand">
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-5">
            <a href={`mailto:${contactEmail}`} className="flex items-center gap-1 hover:text-brand">
              <Mail className="size-3.5" /> {contactEmail}
            </a>
            <a href={contactPhoneHref} className="flex items-center gap-1 hover:text-brand">
              <Phone className="size-3.5" /> {contactPhone}
            </a>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 transition-colors hover:text-brand">
                <Globe className="size-3.5" /> English / {currency}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {(["NPR", "USD"] as const).map((value) => (
                  <DropdownMenuItem key={value} onSelect={() => chooseCurrency(value)}>
                    English / {value}
                    {currency === value ? " ✓" : ""}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Flash strip */}
      {showPromoStrip && (
        <div className="bg-background">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-4 py-2.5 text-center text-xs font-medium text-foreground">
            <span>{promoStrip?.text || "Sofa Week: handcrafted sets — up to 30% off"}</span>
            <Countdown size="sm" hours={promoStrip?.countdownHours ?? 60} />
            <a
              href={promoStrip?.link || "/shop?collection=sale-offers"}
              className="font-semibold text-brand underline underline-offset-2 hover:opacity-80"
            >
              {promoStrip?.linkText || "Shop Now"}
            </a>
          </div>
        </div>
      )}

      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent side="left" className="w-[min(20rem,calc(100vw-1rem))] overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="font-display italic">{navigation?.logo || site.name}</SheetTitle>
          </SheetHeader>
          <div className="px-4 pb-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Shop by category
            </p>
            <ul className="mb-6 grid gap-1">
              {categories.map((c) => (
                <li key={c.slug}>
                  <button
                    onClick={() => {
                      setMenu(false);
                      window.location.href = `/shop?category=${encodeURIComponent(c.name)}`;
                    }}
                    className="w-full rounded-md px-2 py-2 text-left text-sm transition-colors hover:bg-muted hover:text-brand"
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Pages
            </p>
            <ul className="grid gap-1">
              {[...nav, ...utilityLinks].map((n) => (
                <li key={n.label}>
                  <a
                    href={n.href || "/shop"}
                    onClick={() => setMenu(false)}
                    className="block rounded-md px-2 py-2 text-sm hover:bg-muted hover:text-brand"
                  >
                    {n.label}
                  </a>
                  {("items" in n ? n.items : undefined)?.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMenu(false)}
                      className="block rounded-md py-2 pl-5 text-sm text-muted-foreground hover:bg-muted hover:text-brand"
                    >
                      {item.label}
                    </a>
                  ))}
                </li>
              ))}
            </ul>
            <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Currency
            </p>
            <div className="flex gap-2">
              {(["NPR", "USD"] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    chooseCurrency(value);
                    setMenu(false);
                  }}
                  className={`h-9 flex-1 rounded-sm border px-3 text-xs font-semibold ${
                    currency === value ? "border-brand text-brand" : "border-border"
                  }`}
                >
                  English / {value}
                </button>
              ))}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
