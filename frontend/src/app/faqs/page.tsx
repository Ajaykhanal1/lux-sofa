import type { Metadata } from "next";
import { Faqs } from "@/components/pages/InfoPages";

export const metadata: Metadata = { title: "FAQs — Sofa One" };

export default function FaqsPage() {
  return <Faqs />;
}
