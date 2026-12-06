import type { Metadata } from "next";
import { About } from "@/components/pages/InfoPages";

export const metadata: Metadata = { title: "About Us — Lux Sofa" };

export default function AboutPage() {
  return <About />;
}
