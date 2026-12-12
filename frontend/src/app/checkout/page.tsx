import type { Metadata } from "next";
import { Checkout } from "@/components/pages/Checkout";
import { RequireAuth } from "@/components/store/RequireAuth";

export const metadata: Metadata = { title: "Checkout — Sofa One" };

export default function Page() {
  return (
    <RequireAuth>
      <Checkout />
    </RequireAuth>
  );
}
