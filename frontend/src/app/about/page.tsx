import type { Metadata } from "next";
import { About } from "@/components/pages/InfoPages";

export const metadata: Metadata = { title: "About Us — Sofa One" };

export default function AboutPage() {
  return <About />;
}
