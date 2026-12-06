import type { Metadata } from "next";
import { StoreLocator } from "@/components/pages/InfoPages";

export const metadata: Metadata = { title: "Store Locator — Lux Sofa" };

export default function StoreLocatorPage() {
  return <StoreLocator />;
}
