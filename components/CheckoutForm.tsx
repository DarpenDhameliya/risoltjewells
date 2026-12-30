"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Summary from "./Summary";
import { money } from "@/lib/products";
import { lineInfo, placeOrder, totals, useHydrated, useStore } from "@/lib/store";

const FIELDS: { name: string; label: string; type?: string; autoComplete: string; wide?: boolean; pattern?: string }[] = [
  { name: "name", label: "Full name", autoComplete: "name", wide: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", pattern: "[0-9+\\-() ]{7,20}" },
  { name: "address", label: "Street address", autoComplete: "street-address", wide: true },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "postcode", label: "Postcode", autoComplete: "postal-code" },
  { name: "country", label: "Country", autoComplete: "country-name", wide: true },
];

export default function CheckoutForm() {
  const { cart, coupon } = useStore();
  const router = useRouter();
  const [express, setExpress] = useState(false);
  const [payment, setPayment] = useState("Cash on delivery");

  if (!useHydrated()) return <p className="wrap py-20 text-center text-muted">Loading checkout…</p>;
  if (!cart.length)
    return (
      <div className="wrap py-24 text-center">
        <h1 className="text-4xl">Nothing to check out yet</h1>
        <Link href="/shop" className="btn mt-6">Return to shop</Link>
      </div>
    );

  return (
    // The order column sits outside the form because Summary has its own coupon form.
    <div className="wrap grid gap-10 py-12 lg:grid-cols-[1fr_22rem]">
    <form
      id="checkout"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        placeOrder({
          id: `RD-${Date.now().toString(36).toUpperCase()}`,
          name: String(data.get("name")),
          email: String(data.get("email")),
          lines: cart,
          total: totals(cart, coupon, express).total,
          payment,
        });
        router.push("/checkout/complete");
      }}
    >
        <h1 className="mb-6 text-4xl">Delivery details</h1>
        <div className="grid gap-4 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <label key={f.name} className={`text-sm ${f.wide ? "sm:col-span-2" : ""}`}>
              {f.label}
              <input name={f.name} type={f.type ?? "text"} autoComplete={f.autoComplete} pattern={f.pattern} required className="field mt-1" />
            </label>
          ))}
        </div>
        <fieldset className="mt-8 space-y-2">
          <legend className="mb-2 font-serif text-2xl">Delivery method</legend>
          {[[false, "Standard (3–5 days), free over $500, otherwise $15"], [true, "Express (1–2 days), $35"]].map(([value, label]) => (
            <label key={String(value)} className="flex gap-2 text-sm">
              <input type="radio" name="delivery" checked={express === value} onChange={() => setExpress(value as boolean)} className="accent-ink" /> {label}
            </label>
          ))}
        </fieldset>
        <fieldset className="mt-8 space-y-2">
          <legend className="mb-2 font-serif text-2xl">Payment</legend>
          {["Cash on delivery", "Bank transfer"].map((p) => (
            <label key={p} className="flex gap-2 text-sm">
              <input type="radio" name="payment" checked={payment === p} onChange={() => setPayment(p)} className="accent-ink" /> {p}
            </label>
          ))}
          <p className="text-xs text-muted">Demo checkout: no payment is taken and no order is sent to a server.</p>
        </fieldset>
    </form>
      <OrderColumn express={express} />
    </div>
  );
}

function OrderColumn({ express }: { express: boolean }) {
  const { cart } = useStore();
  return (
    <div className="space-y-4">
      <ul className="space-y-2 text-sm">
        {cart.map((l) => (
          <li key={`${l.slug}${l.metal}${l.size}`} className="flex justify-between gap-3">
            <span>{lineInfo(l).name} × {l.qty}</span>
            <span>{money(lineInfo(l).price * l.qty)}</span>
          </li>
        ))}
      </ul>
      <Summary express={express}>
        <button form="checkout" className="btn w-full">Place order</button>
      </Summary>
    </div>
  );
}
