"use client";

import { useState } from "react";
import { ProductCard } from "@/components/store/Sections";
import { StorePage } from "@/components/store/StorePage";
import { useStoreConfig } from "@/components/store/StoreConfig";
import {
  collections as staticCollections,
  products as staticProducts,
  shopCategories as staticCategories,
} from "@/data/products";

export type ShopSearch = { q: string; category: string; collection: string };

export function Shop({ initial }: { initial: ShopSearch }) {
  const { config } = useStoreConfig();
  const products = config ? config.products : staticProducts;
  const collections = config ? config.collections : staticCollections;
  const shopCategories = config ? config.categories : staticCategories;
  const [query, setQuery] = useState(initial.q);
  const [category, setCategory] = useState(initial.category);
  const [maxPrice, setMaxPrice] = useState("all");
  const [sort, setSort] = useState("featured");

  const selected = collections.find(
    (c) => c.slug === initial.collection || c.name === initial.collection,
  );
  const q = query.trim().toLowerCase();
  const list = [...products].filter((p) => {
    const inCategory = !category || p.category === category;
    const inCollection =
      !selected ||
      p.category === selected.filter ||
      p.tags.includes(selected.filter) ||
      p.title.toLowerCase().includes(selected.filter.toLowerCase());
    const inQuery =
      !q || `${p.title} ${p.vendor} ${p.category} ${p.tags.join(" ")}`.toLowerCase().includes(q);
    const inPrice = maxPrice === "all" || p.price <= Number(maxPrice);
    return inCategory && inCollection && inQuery && inPrice;
  });

  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "featured") list.sort((a, b) => Number(b.featured) - Number(a.featured));

  const select =
    "h-9 rounded-sm border border-border bg-background px-2 text-xs outline-hidden focus:border-brand";

  return (
    <StorePage>
      <div className="mx-auto max-w-[1280px] px-4 py-6 lg:px-6">
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Shop all furniture
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold">
          {selected?.name ?? category ?? "Sofas, Beds & More"}
        </h1>
        <p className="mt-1 text-xs text-muted-foreground">{list.length} products</p>

        <div className="mt-5 grid gap-2 rounded-md border border-border bg-muted/50 p-3 sm:grid-cols-4">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search furniture…"
            aria-label="Search furniture"
            className={`${select} min-w-0`}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Category"
            className={select}
          >
            <option value="">All categories</option>
            {shopCategories.map((c) => (
              <option key={c.slug} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            aria-label="Maximum price"
            className={select}
          >
            <option value="all">Any price</option>
            <option value="50000">Under Rs. 50,000</option>
            <option value="100000">Under Rs. 1,00,000</option>
            <option value="200000">Under Rs. 2,00,000</option>
            <option value="500000">Under Rs. 5,00,000</option>
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
            className={select}
          >
            <option value="featured">Featured first</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>

        {list.length ? (
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {list.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        ) : (
          <p className="mt-6 rounded-md border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
            No furniture matches those filters.
          </p>
        )}
      </div>
    </StorePage>
  );
}
