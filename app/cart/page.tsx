import type { Metadata } from "next";
import CartView from "@/components/CartView";
import Steps from "@/components/Steps";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <>
      <Steps current={0} />
      <CartView />
    </>
  );
}
