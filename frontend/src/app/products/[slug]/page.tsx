import type { Metadata } from "next";
import { ProductDetail } from "@/components/pages/ProductDetail";
import { findProduct } from "@/data/products";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${findProduct(slug)?.title ?? "Product"} — Lux Sofa` };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  return <ProductDetail slug={slug} />;
}
