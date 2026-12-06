import type { Metadata } from "next";
import { BlogArticle } from "@/components/pages/Blog";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${decodeURIComponent(slug).replaceAll("-", " ")} — Lux Sofa Blog` };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  return <BlogArticle slug={slug} />;
}
