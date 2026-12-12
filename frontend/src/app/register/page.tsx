import type { Metadata } from "next";
import { Register } from "@/components/pages/Register";

export const metadata: Metadata = { title: "Create account — Sofa One" };

export default function Page() {
  return <Register />;
}
