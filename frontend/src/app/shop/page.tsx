import type { Metadata } from "next";
import { Shop as ShopClient, type ShopSearch } from "@/components/pages/Shop";

export const metadata: Metadata = { title: "Shop Furniture — Sofa One Kathmandu" };

type SearchParams = Record<string, string | string[] | undefined>;
const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? (value[0] ?? "") : (value ?? "");

export default async function ShopPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const initial: ShopSearch = {
    q: first(params.q ?? params.search),
    category: first(params.category),
    collection: first(params.collection),
  };
  return <ShopClient initial={initial} />;
}
