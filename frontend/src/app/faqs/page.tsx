import type { Metadata } from "next";
import { Faqs } from "@/components/pages/InfoPages";

export const metadata: Metadata = { title: "FAQs — Lux Sofa" };

export default function FaqsPage() {
  return <Faqs />;
}
