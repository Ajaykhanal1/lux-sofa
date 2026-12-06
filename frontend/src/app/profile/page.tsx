import type { Metadata } from "next";
import { Profile } from "@/components/pages/Profile";

export const metadata: Metadata = { title: "My account — Lux Sofa" };

export default function Page() {
  return <Profile />;
}
