import type { Metadata } from "next";
import CheckoutForm from "@/components/CheckoutForm";
import Steps from "@/components/Steps";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <>
      <Steps current={1} />
      <CheckoutForm />
    </>
  );
}
