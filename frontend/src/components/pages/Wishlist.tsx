"use client";

import { ProductCard } from "@/components/store/Sections";
import { StorePage } from "@/components/store/StorePage";
import { useStoreConfig } from "@/components/store/StoreConfig";
import { useCart } from "@/components/store/cart";
import { products as staticProducts, type Product } from "@/data/products";

export function Wishlist() {
  const { config } = useStoreConfig();
  const { wishlist, add } = useCart();
  const products = config ? config.products : staticProducts;
  const saved = wishlist
    .map((id) => products.find((product) => product.id === id))
    .filter((p): p is Product => !!p);

  return (
    <StorePage>
      <div className="mx-auto max-w-[1280px] px-4 py-6 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Saved for later
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold">Your wishlist</h1>
          </div>
          {saved.length > 0 && (
            <button
              onClick={() => saved.forEach((p) => add(p))}
              className="h-9 rounded-sm bg-brand px-4 text-xs font-semibold text-brand-foreground transition hover:opacity-90"
            >
              Add all to cart
            </button>
          )}
        </div>

        {saved.length ? (
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {saved.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-md border border-dashed border-border py-20 text-center">
            <p className="text-sm text-muted-foreground">Nothing saved yet.</p>
            <a
              href="/shop"
              className="mt-4 inline-flex h-9 items-center rounded-sm bg-brand px-5 text-xs font-semibold text-brand-foreground"
            >
              Explore furniture
            </a>
          </div>
        )}
      </div>
    </StorePage>
  );
}
