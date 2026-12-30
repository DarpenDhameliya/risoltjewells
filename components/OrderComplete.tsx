"use client";

import Link from "next/link";
import { money } from "@/lib/products";
import { lineInfo, useHydrated, useStore } from "@/lib/store";

export default function OrderComplete() {
  const { order } = useStore();
  if (!useHydrated()) return <p className="wrap py-20 text-center text-muted">Loading…</p>;
  if (!order)
    return (
      <div className="wrap py-24 text-center">
        <h1 className="text-4xl">No recent order</h1>
        <Link href="/shop" className="btn mt-6">Go to shop</Link>
      </div>
    );
  return (
    <div className="wrap max-w-2xl py-16 text-center">
      <h1 className="text-4xl">Thank you, {order.name}</h1>
      <p className="mt-3 text-muted">Order {order.id} · {order.payment}</p>
      <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10 text-left text-sm">
        {order.lines.map((l) => (
          <li key={`${l.slug}${l.metal}${l.size}`} className="flex justify-between py-3">
            <span>{lineInfo(l).name} × {l.qty} <span className="text-muted">({lineInfo(l).detail})</span></span>
            <span>{money(lineInfo(l).price * l.qty)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-lg">Total {money(order.total)}</p>
      <p className="mt-2 text-xs text-muted">Demo order: saved in this browser only.</p>
      <Link href="/shop" className="btn mt-8">Continue shopping</Link>
    </div>
  );
}
