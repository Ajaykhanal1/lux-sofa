import type { Metadata } from "next";
import { Wishlist } from "@/components/pages/Wishlist";
import { RequireAuth } from "@/components/store/RequireAuth";

export const metadata: Metadata = { title: "Wishlist — Sofa One" };

export default function Page() {
  return (
    <RequireAuth>
      <Wishlist />
    </RequireAuth>
  );
}
