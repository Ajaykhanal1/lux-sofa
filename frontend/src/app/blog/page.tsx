import type { Metadata } from "next";
import { BlogIndex } from "@/components/pages/Blog";

export const metadata: Metadata = { title: "Blog — Sofa One" };

export default function BlogPage() {
  return <BlogIndex />;
}
