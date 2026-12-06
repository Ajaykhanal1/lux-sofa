"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Collection, Product } from "@/data/products";
import { getAdminToken } from "@/lib/admin";
import { API_URL } from "@/lib/api";

export type HomeSection = {
  id: string;
  type: string;
  position: number;
  enabled: boolean;
  title: string;
  subtitle?: string;
  description?: string;
  config: Record<string, unknown>;
};

export type NavigationConfig = {
  logo?: string;
  sticky?: boolean;
  showSearch?: boolean;
  showWishlist?: boolean;
  showAccount?: boolean;
  showCart?: boolean;
  announcements?: { label: string; icon?: string; href?: string }[];
  main?: { label: string; href?: string; items?: { label: string; href: string }[] }[];
  utility?: { label: string; href: string }[];
  promoStrip?: {
    enabled?: boolean;
    text?: string;
    linkText?: string;
    link?: string;
    countdownHours?: number;
  };
};

export type FooterConfig = {
  description?: string;
  columns?: { title: string; links: { label: string; href: string }[] }[];
  contact?: { email?: string; phone?: string; address?: string };
  social?: { label: string; href?: string }[];
  newsletter?: { enabled?: boolean; title?: string; description?: string };
  copyright?: string;
  payments?: string[];
};

export type ThemeConfig = Record<string, string>;

export type Banner = {
  id: string;
  title?: string;
  subtitle?: string;
  image?: string;
  mobileImage?: string;
  link?: string;
  linkText?: string;
  position?: number;
  enabled?: boolean;
  startsAt?: string;
  endsAt?: string;
};

export type Campaign = {
  id: string;
  name?: string;
  message?: string;
  linkText?: string;
  link?: string;
  startsAt?: string;
  endsAt?: string;
  enabled?: boolean;
};

export type PagesConfig = {
  about?: {
    eyebrow?: string;
    title?: string;
    body?: string;
    image?: string;
    ctaLabel?: string;
    ctaHref?: string;
    features?: { title: string; text: string }[];
  };
  contact?: { title?: string; intro?: string };
  faqs?: { title?: string; intro?: string; items?: { id?: string; q: string; a: string }[] };
  storeLocator?: { title?: string; intro?: string; hours?: string };
  help?: {
    title?: string;
    intro?: string;
    options?: { title: string; text: string; href: string }[];
  };
};

export type StoreConfig = {
  settings: Record<string, unknown>;
  homepageSections: HomeSection[];
  navigation: NavigationConfig;
  footer: FooterConfig;
  theme: ThemeConfig;
  banners: Banner[];
  campaigns: Campaign[];
  badges: { id: string; label: string; tone: string; enabled: boolean }[];
  pageContent?: PagesConfig;
  products: Product[];
  categories: Collection[];
  collections: Collection[];
  preview?: boolean;
};

const StoreConfigCtx = createContext<{
  config: StoreConfig | null;
  loading: boolean;
  error: boolean;
  refresh: () => void;
}>({ config: null, loading: true, error: false, refresh: () => {} });

export function StoreConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<StoreConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const preview =
      typeof window !== "undefined" && new URLSearchParams(window.location.search).has("preview");
    const token = preview ? getAdminToken() : "";
    fetch(`${API_URL}/api/${preview ? "admin/content/preview" : "storefront"}`, {
      signal: controller.signal,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: StoreConfig) => {
        setConfig(data);
        setError(false);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [nonce]);

  useEffect(() => {
    const theme = config?.theme;
    if (!theme || typeof document === "undefined") return;
    const variables: Record<string, string> = {
      brand: "--brand",
      brandForeground: "--brand-foreground",
      sale: "--sale",
      saleForeground: "--sale-foreground",
      background: "--background",
      foreground: "--foreground",
      muted: "--muted",
      border: "--border",
      radius: "--radius",
    };
    for (const [key, variable] of Object.entries(variables)) {
      const value = theme[key];
      if (value) document.documentElement.style.setProperty(variable, value);
    }
    if (theme.fontHeading) {
      document.documentElement.style.setProperty("--site-font-heading", theme.fontHeading);
    }
    if (theme.fontBody) {
      document.documentElement.style.setProperty("--site-font-body", theme.fontBody);
    }
  }, [config?.theme]);

  useEffect(() => {
    const settings = config?.settings;
    if (!settings || typeof document === "undefined") return;
    const description = typeof settings.seoDescription === "string" ? settings.seoDescription : "";
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }
    if (
      window.location.pathname === "/" &&
      typeof settings.seoTitle === "string" &&
      settings.seoTitle
    ) {
      document.title = settings.seoTitle;
    }
  }, [config?.settings]);

  const refresh = () => {
    if (!config) setLoading(true);
    setError(false);
    setNonce((value) => value + 1);
  };

  return (
    <StoreConfigCtx.Provider value={{ config, loading, error, refresh }}>
      {children}
    </StoreConfigCtx.Provider>
  );
}

export function useStoreConfig() {
  return useContext(StoreConfigCtx);
}

export function useProducts(): Product[] {
  const { config } = useStoreConfig();
  return config?.products?.length ? config.products : [];
}

export function useCollections(): Collection[] {
  const { config } = useStoreConfig();
  return config?.collections?.length ? config.collections : [];
}
