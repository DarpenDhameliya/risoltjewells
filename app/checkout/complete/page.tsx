import type { Metadata } from "next";
import OrderComplete from "@/components/OrderComplete";
import Steps from "@/components/Steps";

export const metadata: Metadata = { title: "Order complete" };

export default function CompletePage() {
  return (
    <>
      <Steps current={2} />
      <OrderComplete />
    </>
  );
}
