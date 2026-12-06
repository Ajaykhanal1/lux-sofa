"use client";

import { useState } from "react";
import { Heart, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { ProductCard } from "@/components/store/Sections";
import { StorePage } from "@/components/store/StorePage";
import { useStoreConfig } from "@/components/store/StoreConfig";
import { Reviews } from "@/components/store/ReviewsSection";
import { money, useCart } from "@/components/store/cart";
import { findProduct, products as staticProducts, relatedProducts } from "@/data/products";

export function ProductDetail({ slug }: { slug: string }) {
  const { config } = useStoreConfig();
  const products = config ? config.products : staticProducts;
  const product = products.find((item) => item.id === slug) ?? findProduct(slug);
  const { add, wishlist, toggleWish } = useCart();
  const [image, setImage] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <StorePage>
        <p className="mx-auto max-w-[1280px] px-4 py-20 text-center text-sm text-muted-foreground">
          That product is not in our catalog.{" "}
          <a className="text-brand underline" href="/shop">
            Browse all furniture
          </a>
          .
        </p>
      </StorePage>
    );
  }

  const images = [...new Set([product.image, ...product.gallery].filter(Boolean))];
  const wished = wishlist.includes(product.id);
  const off = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;
  const related = config
    ? products
        .filter((item) => item.id !== product.id && item.category === product.category)
        .slice(0, 5)
    : relatedProducts(product);

  return (
    <StorePage>
      <div className="mx-auto max-w-[1280px] px-4 py-6 lg:px-6">
        <p className="text-[11px] text-muted-foreground">
          <a href="/shop" className="hover:text-brand">
            Shop
          </a>{" "}
          /{" "}
          <a
            href={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-brand"
          >
            {product.category}
          </a>{" "}
          / {product.title}
        </p>

        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <div>
            <div className="overflow-hidden rounded-md bg-tile">
              <img
                src={images[image]}
                alt={product.title}
                width={1024}
                height={1024}
                className="aspect-square size-full object-cover"
              />
            </div>
            <div className="mt-2 flex gap-2 overflow-x-auto">
              {images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setImage(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`size-16 shrink-0 overflow-hidden rounded-sm border-2 bg-tile ${
                    i === image ? "border-brand" : "border-border"
                  }`}
                >
                  <img src={src} alt="" className="size-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
              {product.vendor} · SKU {product.sku}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold">{product.title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{product.description}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className={`text-2xl font-bold ${product.compareAt ? "text-sale" : ""}`}>
                {money(product.price)}
              </span>
              {product.compareAt && (
                <>
                  <s className="text-sm text-muted-foreground">{money(product.compareAt)}</s>
                  <span className="rounded-sm bg-sale/10 px-1.5 py-0.5 text-xs font-bold text-sale">
                    -{off}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 text-xs font-semibold">Finish</p>
            <div className="mt-2 flex gap-2">
              {product.colors.map((c) => (
                <span
                  key={c}
                  className="size-7 rounded-full border border-border ring-1 ring-background"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>

            <div className="mt-5 flex items-center gap-3">
              <div className="inline-flex items-center rounded-sm border border-border">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="flex size-10 items-center justify-center hover:text-brand"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-10 text-center text-sm tabular-nums">{qty}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQty(Math.min(product.stock, qty + 1))}
                  className="flex size-10 items-center justify-center hover:text-brand"
                >
                  <Plus className="size-4" />
                </button>
              </div>
              <span className="text-[11px] text-muted-foreground">{product.stock} in stock</span>
            </div>

            <div className="mt-5 flex gap-2">
              <button
                onClick={() => add(product, qty)}
                className="h-11 flex-1 rounded-sm bg-brand text-sm font-semibold text-brand-foreground transition hover:opacity-90"
              >
                Add to cart
              </button>
              <button
                onClick={() => toggleWish(product.id)}
                aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                aria-pressed={wished}
                className="flex size-11 items-center justify-center rounded-sm border border-border transition hover:text-sale"
              >
                <Heart className={`size-5 ${wished ? "fill-sale text-sale" : ""}`} />
              </button>
            </div>

            <div className="mt-5 grid gap-2 rounded-md bg-muted/50 p-3 text-xs text-muted-foreground sm:grid-cols-2">
              <span className="flex items-center gap-2">
                <Truck className="size-4" /> Delivery across Nepal
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="size-4" /> 15-year frame warranty
              </span>
            </div>

            {product.details.length > 0 && (
              <div className="mt-6">
                <h2 className="font-display text-base font-semibold">Product details</h2>
                <ul className="mt-3 grid gap-2 text-xs text-muted-foreground">
                  {product.details.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <Reviews productId={product.id} />

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-xl font-bold">You may also like</h2>
            <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {related.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </StorePage>
  );
}
