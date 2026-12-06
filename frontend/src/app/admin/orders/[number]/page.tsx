import { AdminOrderDetail } from "@/components/admin/AdminOrderDetail";

export default async function Page({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  return <AdminOrderDetail number={number} />;
}
