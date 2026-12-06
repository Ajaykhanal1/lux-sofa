import type { Metadata } from "next";
import { OrderDetail } from "@/components/pages/OrderDetail";
import { RequireAuth } from "@/components/store/RequireAuth";

type Params = { params: Promise<{ orderNumber: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { orderNumber } = await params;
  return { title: `Order ${orderNumber} — Lux Sofa` };
}

export default async function OrderPage({ params }: Params) {
  const { orderNumber } = await params;
  return (
    <RequireAuth>
      <OrderDetail orderNumber={orderNumber} />
    </RequireAuth>
  );
}
