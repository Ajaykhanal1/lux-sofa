import type { Metadata } from "next";
import { Cart } from "@/components/pages/Cart";
import { RequireAuth } from "@/components/store/RequireAuth";

export const metadata: Metadata = { title: "Your Cart — Lux Sofa" };

export default function Page() {
  return (
    <RequireAuth>
      <Cart />
    </RequireAuth>
  );
}
