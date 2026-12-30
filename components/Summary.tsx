"use client";

import { useState } from "react";
import { money } from "@/lib/products";
import { COUPONS, setCoupon, totals, useStore } from "@/lib/store";

export default function Summary({ express = false, children }: { express?: boolean; children?: React.ReactNode }) {
  const { cart, coupon } = useStore();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const t = totals(cart, coupon, express);
  const row = (label: string, value: string) => (
    <p className="flex justify-between text-sm"><span>{label}</span><span>{value}</span></p>
  );

  return (
    <aside className="h-fit space-y-3 bg-sand p-6">
      <h2 className="text-2xl">Order summary</h2>
      {row("Subtotal", money(t.subtotal))}
      {t.discount ? row(`Discount (${coupon})`, `−${money(t.discount)}`) : null}
      {row("Delivery", t.shipping ? money(t.shipping) : "Free")}
      <p className="flex justify-between border-t border-ink/15 pt-3 text-lg"><span>Total</span><span>{money(t.total)}</span></p>
      {coupon ? (
        <button type="button" onClick={() => setCoupon("")} className="link text-sm">Remove code {coupon}</button>
      ) : (
        <form
          className="flex"
          onSubmit={(e) => {
            e.preventDefault();
            const value = code.trim().toUpperCase();
            if (!Object.hasOwn(COUPONS, value)) return setError("That code is not valid.");
            setCoupon(value);
            setCode("");
            setError("");
          }}
        >
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Discount code" aria-label="Discount code" className="field" />
          <button className="border border-ink px-4 text-xs uppercase tracking-widest">Apply</button>
        </form>
      )}
      {error ? <p role="alert" className="text-sm text-red-700">{error}</p> : null}
      {children}
    </aside>
  );
}
