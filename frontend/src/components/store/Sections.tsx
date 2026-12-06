import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShieldCheck,
  Truck,
  RotateCcw,
  CreditCard,
  PackageCheck,
  Eye,
} from "lucide-react";
import {
  collections as staticCollections,
  products as staticProducts,
  site,
  type Collection,
  type Product,
} from "@/data/products";
import { API_URL } from "@/lib/api";
import { money, useCart } from "./cart";
import { Countdown } from "./Countdown";
import type { SearchState } from "./Header";
import { useStoreConfig, type HomeSection } from "./StoreConfig";
import { HotDealsSkeleton } from "./HomeSkeleton";

const container = "mx-auto max-w-[1280px] px-4 lg:px-6";

type CategoryItem = { name: string; image: string; slug?: string; count?: number };
type ServiceItem = { icon?: string; title: string; description?: string };
type PromoItem = {
  image: string;
  title: string;
  detail?: string;
  off?: string;
  link?: string;
};
type HeroSlide = {
  image: string;
  mobileImage?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  align?: string;
  position?: string;
};

const configValue = <T,>(section: HomeSection | undefined, key: string, fallback: T): T => {
  const value = section?.config?.[key];
  return (value as T) ?? fallback;
};

const configList = <T,>(section: HomeSection | undefined, key: string): T[] => {
  const value = section?.config?.[key];
  return Array.isArray(value) ? (value as T[]) : [];
};

export function ActiveBanners() {
  const { config } = useStoreConfig();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const banners = [...(config?.banners ?? [])]
    .filter((banner) => {
      if (banner.enabled === false) return false;
      const startsAt = banner.startsAt ? Date.parse(banner.startsAt) : 0;
      const endsAt = banner.endsAt ? Date.parse(banner.endsAt) : 0;
      return (!startsAt || startsAt <= now) && (!endsAt || endsAt >= now);
    })
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));

  if (!banners.length) return null;

  return (
    <section className={`${container} py-2`} aria-label="Promotional banners">
      <div className="no-scrollbar flex gap-2 overflow-x-auto">
        {banners.map((banner) => {
          const content = (
            <div className="relative min-w-64 flex-1 overflow-hidden rounded-md bg-muted">
              {banner.image && (
                <img
                  src={banner.image}
                  alt={banner.title || "Promotion"}
                  loading="lazy"
                  className="aspect-[16/5] w-full object-cover"
                />
              )}
              <div className="absolute inset-0 flex flex-col justify-center bg-linear-to-r from-hero-dark/80 via-hero-dark/30 to-transparent p-4 text-brand-foreground">
                {banner.subtitle && (
                  <p className="text-[10px] font-semibold uppercase tracking-wider opacity-80">
                    {banner.subtitle}
                  </p>
                )}
                {banner.title && (
                  <p className="font-display text-base font-bold sm:text-lg">{banner.title}</p>
                )}
                {banner.linkText && (
                  <span className="mt-2 text-[11px] font-semibold underline underline-offset-4">
                    {banner.linkText}
                  </span>
                )}
              </div>
            </div>
          );

          return banner.link ? (
            <a key={banner.id} href={banner.link} className="flex-1">
              {content}
            </a>
          ) : (
            <div key={banner.id} className="flex-1">
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function CampaignStrip() {
  const { config } = useStoreConfig();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const campaign = [...(config?.campaigns ?? [])]
    .filter((item) => {
      if (item.enabled === false) return false;
      const startsAt = item.startsAt ? Date.parse(item.startsAt) : 0;
      const endsAt = item.endsAt ? Date.parse(item.endsAt) : 0;
      return (!startsAt || startsAt <= now) && (!endsAt || endsAt >= now);
    })
    .sort((a, b) => {
      const aEnd = a.endsAt ? Date.parse(a.endsAt) : Number.MAX_SAFE_INTEGER;
      const bEnd = b.endsAt ? Date.parse(b.endsAt) : Number.MAX_SAFE_INTEGER;
      return aEnd - bEnd;
    })[0];

  if (!campaign) return null;
  const hours = campaign.endsAt
    ? Math.max(1, Math.ceil((Date.parse(campaign.endsAt) - now) / 3_600_000))
    : 0;

  return (
    <section className={`${container} py-2`} aria-label="Current campaign">
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-md bg-brand px-4 py-2 text-center text-brand-foreground">
        <p className="text-xs font-semibold">
          {campaign.name}
          {campaign.message ? `: ${campaign.message}` : ""}
        </p>
        {campaign.link && campaign.linkText && (
          <a href={campaign.link} className="text-xs font-bold underline underline-offset-4">
            {campaign.linkText}
          </a>
        )}
        {hours > 0 && <Countdown hours={hours} size="sm" />}
      </div>
    </section>
  );
}

export function Categories({
  onPick,
  items,
}: {
  onPick: (c: string) => void;
  items: CategoryItem[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  if (!items.length) return null;
  const list = items;
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 300, behavior: "smooth" });
  const arrow =
    "absolute top-1/2 z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background shadow-card transition hover:text-brand sm:flex xl:hidden";
  return (
    <section className={`${container} relative py-3`} aria-label="Categories">
      <button
        className={`${arrow} left-1`}
        onClick={() => scroll(-1)}
        aria-label="Previous categories"
      >
        <ChevronLeft className="size-4" />
      </button>
      <div
        ref={ref}
        className="no-scrollbar flex snap-x gap-2 overflow-x-auto xl:grid xl:grid-cols-12"
      >
        {list.map((c) => (
          <button
            key={c.name}
            onClick={() => onPick(c.name)}
            className="group w-24 shrink-0 snap-start rounded-md border border-border bg-background p-2 text-center transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-card sm:w-28 xl:w-auto"
          >
            <span className="block aspect-square overflow-hidden rounded-sm bg-tile">
              <img
                src={c.image}
                alt=""
                loading="lazy"
                width={512}
                height={512}
                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </span>
            <span className="mt-2 block truncate text-[11px] font-semibold text-foreground">
              {c.name}
            </span>
          </button>
        ))}
      </div>
      <button className={`${arrow} right-1`} onClick={() => scroll(1)} aria-label="Next categories">
        <ChevronRight className="size-4" />
      </button>
    </section>
  );
}

function ShopLink({ children }: { children: string }) {
  return (
    <a
      href="/shop"
      className="text-[11px] font-semibold text-foreground underline underline-offset-4 transition-colors hover:text-brand"
    >
      {children}
    </a>
  );
}

function HeroCarousel({ section }: { section?: HomeSection }) {
  const slides = configList<HeroSlide>(section, "slides");
  const autoplay = configValue(section, "autoplay", true);
  const interval = configValue(section, "interval", 6000);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!autoplay || slides.length < 2) return;
    const timer = window.setInterval(
      () => {
        setIndex((value) => (value + 1) % slides.length);
      },
      Math.max(2500, Number(interval) || 6000),
    );
    return () => window.clearInterval(timer);
  }, [autoplay, interval, slides.length]);

  if (!slides.length) return <StaticHero />;

  const slide = slides[index % slides.length];
  return (
    <section className={`${container} py-3`}>
      <div className="relative overflow-hidden rounded-md bg-hero-dark">
        <img
          src={slide.image}
          alt={slide.title || "Hero banner"}
          width={1280}
          height={720}
          fetchPriority="high"
          className="aspect-[4/3] size-full object-cover sm:aspect-[16/9] lg:aspect-[21/9]"
        />
        <div
          className={`absolute inset-0 flex flex-col justify-end bg-linear-to-t from-hero-dark/90 via-hero-dark/20 to-transparent p-5 sm:p-8 lg:p-12 ${
            slide.align === "center"
              ? "items-center text-center"
              : slide.align === "right"
                ? "items-end text-right"
                : "items-start text-left"
          }`}
        >
          {slide.subtitle && (
            <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-foreground/80">
              {slide.subtitle}
            </p>
          )}
          {slide.title && (
            <h1 className="mt-1 max-w-2xl font-display text-xl font-bold text-brand-foreground sm:text-3xl lg:text-4xl">
              {slide.title}
            </h1>
          )}
          {slide.description && (
            <p className="mt-2 max-w-xl text-xs text-brand-foreground/80 sm:text-sm">
              {slide.description}
            </p>
          )}
          {slide.buttonText && (
            <a
              href={slide.buttonLink || "/shop"}
              className="mt-4 inline-flex h-9 items-center rounded-sm bg-background px-6 text-xs font-semibold text-foreground transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              {slide.buttonText}
            </a>
          )}
        </div>
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => setIndex((value) => (value - 1 + slides.length) % slides.length)}
              aria-label="Previous slide"
              className="absolute top-1/2 left-3 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 text-foreground shadow-card hover:bg-background"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((value) => (value + 1) % slides.length)}
              aria-label="Next slide"
              className="absolute top-1/2 right-3 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 text-foreground shadow-card hover:bg-background"
            >
              <ChevronRight className="size-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => setIndex(i)}
                  className={`size-1.5 rounded-full ${i === index ? "bg-brand-foreground" : "bg-brand-foreground/40"}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function StaticHero() {
  return (
    <section className={`${container} py-3`}>
      <div className="grid gap-2 md:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr] lg:grid-rows-2">
        <div className="relative overflow-hidden rounded-md bg-hero-dark md:col-span-3 lg:col-span-1 lg:row-span-2">
          <img
            src={site.hero.main}
            alt="Handcrafted luxury sofa set in a modern living room"
            width={1280}
            height={896}
            fetchPriority="high"
            className="aspect-[4/3] size-full object-cover md:aspect-[16/9] lg:aspect-auto lg:min-h-[400px]"
          />
          <span className="absolute top-3 left-3 flex size-14 flex-col items-center justify-center rounded-full bg-sale text-center font-display text-[9px] font-bold uppercase leading-tight text-sale-foreground shadow-lift">
            Top<span className="text-sm">Pick</span>
          </span>
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-hero-dark/90 to-transparent p-5 sm:p-8">
            <h1 className="font-display text-xl font-bold text-brand-foreground sm:text-2xl">
              Handcrafted Sofas for Modern Living
            </h1>
            <a
              href="/shop?collection=sofa-sets"
              className="mt-3 inline-flex h-9 items-center rounded-sm bg-background px-6 text-xs font-semibold text-foreground transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              Explore Sofa Sets
            </a>
          </div>
        </div>
        <div className="flex flex-col rounded-md bg-sky p-5">
          <p className="text-[10px] font-medium text-muted-foreground">L Shape & Corner</p>
          <h2 className="mt-1 font-display text-base font-semibold text-foreground">
            Made for Your Space
          </h2>
          <div className="mt-2">
            <ShopLink>Explore Now</ShopLink>
          </div>
          <img
            src={site.hero.sofa}
            alt="Luxury L shape sofa"
            loading="lazy"
            width={1024}
            height={1024}
            className="mx-auto mt-2 h-36 w-auto object-cover"
          />
        </div>
        <div className="flex flex-col rounded-md bg-lavender p-5 text-center lg:row-span-2">
          <h2 className="font-display text-base font-semibold text-foreground">
            Complete Your Bedroom
          </h2>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Wooden beds and mattresses made for restful nights.
          </p>
          <div className="mt-2">
            <ShopLink>Shop Bedroom</ShopLink>
          </div>
          <img
            src={site.hero.bed}
            alt="Royal carved wooden bed"
            loading="lazy"
            width={768}
            height={1024}
            className="mx-auto mt-4 h-56 w-auto object-cover lg:mt-auto lg:h-72"
          />
        </div>
        <div className="flex flex-col rounded-md bg-sky p-5">
          <p className="text-[10px] font-medium text-muted-foreground">Wardrobes & Storage</p>
          <h2 className="mt-1 font-display text-base font-semibold text-foreground">
            Storage That Looks Good
          </h2>
          <div className="mt-2">
            <ShopLink>Discover Now</ShopLink>
          </div>
          <img
            src={site.hero.wardrobe}
            alt="Wooden wardrobe with storage"
            loading="lazy"
            width={1024}
            height={1024}
            className="mx-auto mt-2 h-36 w-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export function Hero() {
  // Fixed legacy hero grid; keep this section's UI unchanged.
  return <StaticHero />;
}

const serviceIcons = {
  package: PackageCheck,
  truck: Truck,
  rotate: RotateCcw,
  "credit-card": CreditCard,
  shield: ShieldCheck,
} as const;

export function Services({ items }: { items: ServiceItem[] }) {
  if (!items.length) return null;
  return (
    <section className={`${container} py-3`} aria-label="Our services">
      <div className="no-scrollbar flex gap-2 overflow-x-auto lg:grid lg:grid-cols-5">
        {items.map((s) => {
          const Icon = serviceIcons[s.icon as keyof typeof serviceIcons] ?? PackageCheck;
          return (
            <div
              key={s.title}
              className="flex min-w-56 items-center gap-3 rounded-md border border-border bg-muted/50 px-4 py-3 lg:min-w-0"
            >
              <Icon className="size-5 shrink-0 text-foreground" />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-foreground">{s.title}</p>
                {s.description && (
                  <p className="truncate text-[11px] text-muted-foreground">{s.description}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const badgeTone = {
  brand: "bg-foreground text-background",
  sale: "bg-sale text-sale-foreground",
  sky: "bg-brand text-brand-foreground",
};

export function ProductCard({ p }: { p: Product }) {
  const { add, wishlist, toggleWish } = useCart();
  const { config } = useStoreConfig();
  const wished = wishlist.includes(p.id);
  const off = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  const configuredBadge = p.badge
    ? config?.badges?.find((badge) => badge.label === p.badge?.label)
    : undefined;
  const showBadge =
    !!p.badge &&
    (!config?.badges?.length || (configuredBadge?.enabled !== false && !!configuredBadge));
  const badge = configuredBadge ?? p.badge;
  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden rounded-md bg-tile">
        {showBadge && badge && (
          <span
            className={`absolute top-2 left-2 z-10 rounded-sm px-1.5 py-0.5 text-[10px] font-bold ${badgeTone[badge.tone as keyof typeof badgeTone] ?? badgeTone.brand}`}
          >
            {badge.label}
          </span>
        )}
        <button
          onClick={() => toggleWish(p.id)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          className="absolute top-2 right-2 z-10 flex size-10 items-center justify-center rounded-full bg-background shadow-card transition hover:text-sale"
        >
          <Heart className={`size-4 ${wished ? "fill-sale text-sale" : ""}`} />
        </button>
        <a href={`/products/${p.id}`} aria-label={`View ${p.title}`}>
          <img
            src={p.image}
            alt={p.title}
            loading="lazy"
            width={512}
            height={512}
            className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </a>
      </div>
      <p className="mt-3 text-[10px] uppercase tracking-wide text-muted-foreground">{p.vendor}</p>
      <h3 className="mt-0.5 line-clamp-2 min-h-8 text-xs font-semibold leading-4 text-foreground">
        {p.title}
      </h3>
      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
        <span className={`text-sm font-bold ${p.compareAt ? "text-sale" : "text-foreground"}`}>
          {money(p.price)}
        </span>
        {p.compareAt && (
          <>
            <s className="text-[11px] text-muted-foreground">{money(p.compareAt)}</s>
            <span className="rounded-sm bg-sale/10 px-1 text-[10px] font-bold text-sale">
              -{off}%
            </span>
          </>
        )}
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-[10px] text-muted-foreground">
        <span className={`size-1.5 rounded-full ${p.stock < 10 ? "bg-sale" : "bg-success"}`} />{" "}
        {p.stock < 10 ? `Only ${p.stock} left` : "In stock"}
      </p>
      <div className="mt-3 flex gap-1.5">
        <button
          onClick={() => add(p)}
          className="h-10 flex-1 rounded-sm border border-foreground bg-background text-[11px] font-semibold text-foreground transition hover:bg-foreground hover:text-background"
        >
          Add to cart
        </button>
        <a
          href={`/products/${p.id}`}
          aria-label={`View ${p.title}`}
          className="flex size-10 items-center justify-center rounded-sm border border-border transition hover:border-brand hover:text-brand"
        >
          <Eye className="size-3.5" />
        </a>
      </div>
    </article>
  );
}

function ProductGrid({ list }: { list: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {list.map((p) => (
        <ProductCard key={p.id} p={p} />
      ))}
    </div>
  );
}

export function ProductCollection({ section }: { section: HomeSection }) {
  const { config } = useStoreConfig();
  const allProducts = config ? config.products : staticProducts;
  const productIds = configList<string>(section, "productIds");
  const limit = Number(configValue(section, "limit", 12)) || 12;
  const mode = configValue<string>(section, "mode", "auto");
  const filtered =
    mode === "manual" && productIds.length
      ? allProducts.filter((product) => productIds.includes(product.id))
      : section.type === "featured"
        ? allProducts.filter((product) => product.featured)
        : allProducts;
  const list = filtered.slice(0, limit);
  if (!list.length) return null;
  return (
    <section id={section.id} className={`${container} scroll-mt-4 py-8`} aria-label={section.title}>
      <div className="mb-5">
        {section.subtitle && (
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            {section.subtitle}
          </p>
        )}
        <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
          {section.title}
        </h2>
        {section.description && (
          <p className="mt-1 max-w-2xl text-xs text-muted-foreground">{section.description}</p>
        )}
      </div>
      <ProductGrid list={list} />
    </section>
  );
}

export function FlashSale({
  section,
  adminSelection = false,
}: {
  section?: HomeSection;
  adminSelection?: boolean;
}) {
  const { config } = useStoreConfig();
  const allProducts = config ? config.products : staticProducts;
  const [saleProducts, setSaleProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const productIds = !adminSelection && section ? configList<string>(section, "productIds") : [];

  useEffect(() => {
    if (productIds.length) {
      setLoading(false);
      setFailed(false);
      setSaleProducts(
        productIds
          .map((id) => allProducts.find((product) => product.id === id))
          .filter((product): product is Product => !!product),
      );
      return;
    }
    if (section && !adminSelection) {
      setSaleProducts([]);
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    setFailed(false);
    fetch(`${API_URL}/api/flash-sale`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (!Array.isArray(data?.selected_ids)) {
          setSaleProducts([]);
          return;
        }
        setSaleProducts(
          data.selected_ids
            .map((id: string) => allProducts.find((product) => product.id === String(id)))
            .filter((product: Product | undefined): product is Product => !!product),
        );
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [allProducts, productIds.join(","), adminSelection, !!section]);

  if (loading) return <HotDealsSkeleton />;
  if (failed && !saleProducts.length) {
    return (
      <section className={`${container} py-8`} role="status">
        <p className="text-sm text-muted-foreground">Deals couldn’t be loaded.</p>
      </section>
    );
  }
  if (!saleProducts.length) return null;
  const endsAt = section ? String(configValue(section, "endsAt", "")) : "";
  const hours =
    endsAt && !Number.isNaN(Date.parse(endsAt))
      ? Math.max(0, Math.ceil((Date.parse(endsAt) - Date.now()) / 3_600_000))
      : 52;
  return (
    <section id={section?.id || "flash-sale"} className={`${container} scroll-mt-4 py-8`}>
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            {section?.subtitle || "Limited time offers"}
          </p>
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            {section?.title || "Flash Sale"}
          </h2>
          {section?.description && (
            <p className="mt-1 text-xs text-muted-foreground">{section.description}</p>
          )}
        </div>
        {configValue(section, "showCountdown", true) && (
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
            Hurry up! Offers end in <Countdown hours={hours} />
          </div>
        )}
      </div>
      <ProductGrid list={saleProducts} />
    </section>
  );
}

export function BestSellers({
  search,
  onClear,
  section,
}: {
  search: SearchState;
  onClear: () => void;
  section?: HomeSection;
}) {
  const { config } = useStoreConfig();
  const allProducts = config ? config.products : staticProducts;
  const allCollections = config ? config.collections : staticCollections;
  const productIds = section ? configList<string>(section, "productIds") : [];
  const limit = section ? Number(configValue(section, "limit", 24)) || 24 : 24;
  const q = search.query.trim().toLowerCase();
  const [page, setPage] = useState(0);
  const [order, setOrder] = useState(allProducts);
  const [perPage, setPerPage] = useState(24);

  useEffect(() => {
    const base =
      productIds.length > 0
        ? allProducts.filter((product) => productIds.includes(product.id))
        : [...allProducts];
    const shuffled = [...base];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setOrder(shuffled);
  }, [allProducts, productIds.join(",")]);

  // four rows of cards at the current breakpoint
  useEffect(() => {
    const fit = () => {
      const cols = innerWidth >= 1024 ? 6 : innerWidth >= 768 ? 4 : innerWidth >= 640 ? 3 : 2;
      setPerPage(cols * 4);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => setPage(0), [search.category, search.query]);

  const collection = allCollections.find((c: Collection) => c.name === search.category);
  const list = order.filter(
    (p) =>
      (!search.category ||
        (collection
          ? p.category === collection.filter ||
            p.tags.includes(collection.filter) ||
            p.title.toLowerCase().includes(collection.filter.toLowerCase())
          : p.category === search.category)) &&
      (!q || `${p.title} ${p.vendor} ${p.category} ${p.tags.join(" ")}`.toLowerCase().includes(q)),
  );
  const pageCount = Math.ceil(list.length / Math.min(perPage, limit));
  const current = Math.max(0, Math.min(page, pageCount - 1));
  const visible = list.slice(current * perPage, (current + 1) * perPage);
  const filtered = !!(q || search.category);
  const go = (next: number) => {
    setPage(next);
    document.getElementById(section?.id || "best-sellers")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section
      id={section?.id || "best-sellers"}
      className={`${container} scroll-mt-4 py-8`}
      aria-label={section?.title || "Best Sellers"}
    >
      <div className="mb-5 grid grid-cols-1 items-end gap-3 sm:flex sm:justify-between">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            {section?.subtitle || "Our top picks"}
          </p>
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            {filtered ? "Search Results" : section?.title || "Best Sellers"}
          </h2>
          {section?.description && !filtered && (
            <p className="mt-1 text-xs text-muted-foreground">{section.description}</p>
          )}
        </div>
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          Hurry up! Offers end in <Countdown hours={52} />
        </div>
      </div>
      {filtered && (
        <p className="mb-4 text-xs text-muted-foreground">
          {list.length} result{list.length === 1 ? "" : "s"}
          {search.category && ` in ${search.category}`}
          {q && ` for “${search.query}”`} ·{" "}
          <button onClick={onClear} className="font-semibold text-brand underline">
            Clear
          </button>
        </p>
      )}
      {list.length ? (
        <>
          <ProductGrid list={visible} />
          {pageCount > 1 && (
            <nav
              className="mt-8 flex items-center justify-center gap-1.5"
              aria-label="Product pagination"
            >
              <button
                type="button"
                onClick={() => go(current - 1)}
                disabled={current === 0}
                aria-label="Previous page"
                className="flex size-8 items-center justify-center rounded-sm border border-border transition hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-40"
              >
                <ChevronLeft className="size-4" />
              </button>
              {Array.from({ length: pageCount }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === current ? "page" : undefined}
                  className={`h-8 min-w-8 rounded-sm border px-2 text-xs font-semibold transition ${i === current ? "border-brand bg-brand text-brand-foreground" : "border-border hover:border-brand hover:text-brand"}`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                type="button"
                onClick={() => go(current + 1)}
                disabled={current >= pageCount - 1}
                aria-label="Next page"
                className="flex size-8 items-center justify-center rounded-sm border border-border transition hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-40"
              >
                <ChevronRight className="size-4" />
              </button>
            </nav>
          )}
        </>
      ) : (
        <p className="rounded-md border border-dashed border-border py-12 text-center text-sm text-muted-foreground">
          No products match your search.
        </p>
      )}
    </section>
  );
}

export function Promos({ section }: { section?: HomeSection }) {
  const configured = section ? configList<PromoItem>(section, "items") : [];
  const items = configured.map((p, i) => ({
    img: p.image,
    t: p.title,
    d: p.detail,
    off: p.off,
    href: p.link || "#best-sellers",
    cls: i === 1 ? "md:col-span-2" : "md:col-span-1",
  }));
  if (!items.length) return null;
  return (
    <section
      id={section?.id || "promos"}
      className={`${container} pb-10`}
      aria-label={section?.title || "Promotions"}
    >
      {section?.title && (
        <div className="mb-4">
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            {section.subtitle || "Offers"}
          </p>
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            {section.title}
          </h2>
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-5">
        {items.map((i) => (
          <a
            key={i.t}
            href={i.href}
            className={`group relative block h-52 overflow-hidden rounded-md bg-muted ${i.cls}`}
          >
            <img
              src={i.img}
              alt=""
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {i.off && (
              <span className="absolute top-3 left-3 flex size-12 flex-col items-center justify-center rounded-full bg-sale text-[11px] font-bold leading-none text-sale-foreground">
                {i.off}
                <span className="text-[8px] font-medium">OFF</span>
              </span>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-hero-dark/85 to-transparent p-4">
              <p className="font-display text-sm font-semibold text-brand-foreground">{i.t}</p>
              {i.d && <p className="text-[11px] text-brand-foreground/80">{i.d}</p>}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function SectionRenderer({
  section,
  search,
  onPick,
  onClear,
}: {
  section: HomeSection;
  search: SearchState;
  onPick: (category: string) => void;
  onClear: () => void;
}) {
  const { config } = useStoreConfig();
  if (section.enabled === false) return null;

  switch (section.type) {
    case "hero":
      return <Hero />;
    case "categories": {
      const items = config?.categories?.length
        ? config.categories
        : configList<CategoryItem>(section, "items");
      return <Categories onPick={onPick} items={items} />;
    }
    case "services": {
      const items = configList<ServiceItem>(section, "items");
      return <Services items={items} />;
    }
    case "deals":
      return (
        <>
          <FlashSale
            section={{
              ...section,
              id: `${section.id}-flash-sale`,
              title: "Flash Sale",
              subtitle: "Limited time offers",
              config: { ...section.config, showCountdown: true },
            }}
            adminSelection
          />
          <FlashSale section={section} />
        </>
      );
    case "bestsellers":
      return <BestSellers search={search} onClear={onClear} section={section} />;
    case "newarrivals":
    case "featured":
      return <ProductCollection section={section} />;
    case "promos":
      return <Promos section={section} />;
    case "testimonials": {
      const items = configList<{ name?: string; quote?: string; rating?: number }>(
        section,
        "items",
      );
      if (!items.length) return null;
      return (
        <section id={section.id} className={`${container} py-8`}>
          <div className="mb-5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {section.subtitle}
            </p>
            <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
              {section.title}
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.slice(0, Number(configValue(section, "limit", 6)) || 6).map((item, index) => (
              <blockquote
                key={index}
                className="rounded-md border border-border bg-background p-4 text-sm"
              >
                {item.quote && <p className="text-muted-foreground">“{item.quote}”</p>}
                {item.name && (
                  <footer className="mt-3 text-xs font-semibold text-foreground">
                    {item.name}
                  </footer>
                )}
              </blockquote>
            ))}
          </div>
        </section>
      );
    }
    default:
      return null;
  }
}

export function Footer() {
  const { config } = useStoreConfig();
  const [pages, setPages] = useState<{ title: string; slug: string }[]>([]);
  const footer = config?.footer;
  useEffect(() => {
    fetch(`${API_URL}/api/pages`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: { title: string; slug: string }[]) => setPages(data))
      .catch(() => setPages([]));
  }, []);
  const columns = config
    ? (footer?.columns ?? [])
    : [
        {
          title: "Shop",
          links: [
            { label: "Sofa Sets", href: "/shop?collection=sofa-sets" },
            { label: "Beds", href: "/shop?category=Bed" },
            { label: "Wardrobes", href: "/shop?category=Wardrobe" },
            { label: "Dining Sets", href: "/shop?category=Dining%20Table" },
          ],
        },
        {
          title: "Support",
          links: [],
        },
        {
          title: "Company",
          links: [
            { label: "About Us", href: "/about" },
            { label: "Showroom", href: "/store-locator" },
            { label: "Careers", href: "/contact?subject=Careers" },
            { label: "Blog", href: "/blog" },
            { label: "Contact", href: "/contact" },
          ],
        },
      ];
  const social = config
    ? (footer?.social ?? [])
    : [
        { label: "Facebook", href: "" },
        { label: "Instagram", href: "" },
        { label: "TikTok", href: "" },
      ];
  const newsletter = footer?.newsletter;
  return (
    <footer id="footer" className="border-t border-border bg-muted/50">
      <div
        className={`${container} grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]`}
      >
        <div>
          <p className="font-display text-xl font-extrabold italic">
            {config?.navigation?.logo || site.name}
          </p>
          <p className="mt-2 max-w-sm text-xs text-muted-foreground">
            {footer?.description ||
              "Handcrafted furniture for every room. Get new arrivals and offers in your inbox."}
          </p>
          {newsletter?.enabled !== false && (
            <>
              {newsletter?.title && (
                <p className="mt-3 text-xs font-semibold text-foreground">{newsletter.title}</p>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  (e.currentTarget as HTMLFormElement).reset();
                  import("sonner").then(({ toast }) => toast.success("You're subscribed!"));
                }}
                className="mt-3 flex max-w-sm gap-2"
              >
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  aria-label="Email"
                  className="h-9 min-w-0 flex-1 rounded-sm border border-border bg-background px-3 text-xs outline-hidden focus:border-brand"
                />
                <button className="h-9 shrink-0 rounded-sm bg-brand px-4 text-xs font-semibold text-brand-foreground transition hover:opacity-90">
                  Subscribe
                </button>
              </form>
            </>
          )}
          {social.length > 0 && (
            <div className="mt-4 flex gap-3">
              {social.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-[11px] text-muted-foreground hover:text-brand"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span key={item.label} className="text-[11px] text-muted-foreground">
                    {item.label}
                  </span>
                ),
              )}
            </div>
          )}
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
              {c.title}
            </p>
            <ul className="mt-3 grid gap-2">
              {(c.title.toLowerCase() === "support"
                ? pages.map((page) => ({ label: page.title, href: `/pages/${page.slug}` }))
                : c.links
              ).map((x) => (
                <li key={x.label}>
                  <a
                    href={x.href}
                    className="text-xs text-muted-foreground transition-colors hover:text-brand"
                  >
                    {x.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border py-4 text-center text-[11px] text-muted-foreground">
        {footer?.copyright ||
          `© ${new Date().getFullYear()} ${site.fullName}. All rights reserved.`}
      </div>
    </footer>
  );
}
