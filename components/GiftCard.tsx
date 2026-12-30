"use client";

import { useState } from "react";
import { GIFT_AMOUNTS, money } from "@/lib/products";
import { addToCart } from "@/lib/store";

export default function GiftCard() {
  const [amount, setAmount] = useState(GIFT_AMOUNTS[1]);
  return (
    <div className="wrap grid items-center gap-10 py-12 md:grid-cols-2">
      <div className="flex aspect-[8/5] flex-col items-center justify-center bg-ink text-ivory shadow-xl">
        <p className="font-serif text-3xl tracking-widest">Risolt <span className="text-gold">◆</span> Diamond</p>
        <p className="mt-4 text-4xl">{money(amount)}</p>
      </div>
      <div>
        <h2 className="text-3xl">Choose an amount</h2>
        <div className="my-5 flex flex-wrap gap-3">
          {GIFT_AMOUNTS.map((a) => (
            <button key={a} aria-pressed={a === amount} onClick={() => setAmount(a)} className={a === amount ? "btn" : "btn-outline"}>{money(a)}</button>
          ))}
        </div>
        <button className="btn w-full" onClick={() => addToCart({ slug: "gift-card", metal: "", size: String(amount), qty: 1 })}>Add gift card to cart</button>
      </div>
    </div>
  );
}
