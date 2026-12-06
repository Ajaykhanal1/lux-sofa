import { StaticPage } from "@/components/pages/Blog";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <StaticPage slug={slug} />;
}
