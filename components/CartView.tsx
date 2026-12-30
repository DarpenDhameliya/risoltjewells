"use client";

import Link from "next/link";
import LineItem from "./LineItem";
import Summary from "./Summary";
import { useHydrated, useStore } from "@/lib/store";

export default function CartView() {
  const { cart } = useStore();
  if (!useHydrated()) return <p className="wrap py-20 text-center text-muted">Loading your cart…</p>;
  if (!cart.length)
    return (
      <div className="wrap py-24 text-center">
        <h1 className="text-4xl">Your cart is empty</h1>
        <Link href="/shop" className="btn mt-6">Return to shop</Link>
      </div>
    );
  return (
    <div className="wrap grid gap-10 py-12 lg:grid-cols-[1fr_22rem]">
      <div>
        <h1 className="mb-4 text-4xl">Your cart</h1>
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {cart.map((l) => <LineItem key={`${l.slug}${l.metal}${l.size}`} line={l} />)}
        </ul>
        <Link href="/shop" className="link mt-5 inline-block text-sm">Continue shopping</Link>
      </div>
      <Summary>
        <Link href="/checkout" className="btn w-full">Proceed to checkout</Link>
      </Summary>
    </div>
  );
}
