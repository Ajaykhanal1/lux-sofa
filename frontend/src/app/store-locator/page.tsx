import type { Metadata } from "next";
import { StoreLocator } from "@/components/pages/InfoPages";

export const metadata: Metadata = { title: "Store Locator — Sofa One" };

export default function StoreLocatorPage() {
  return <StoreLocator />;
}
