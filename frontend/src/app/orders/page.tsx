import type { Metadata } from "next";
import { Orders } from "@/components/pages/Orders";
import { RequireAuth } from "@/components/store/RequireAuth";

export const metadata: Metadata = { title: "Track Order — Sofa One" };

export default function Page() {
  return (
    <RequireAuth>
      <Orders />
    </RequireAuth>
  );
}
