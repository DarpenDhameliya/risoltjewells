"use client";

import { useState } from "react";
import Quantity from "./Quantity";
import type { Metal, Product } from "@/lib/products";
import { addToCart, toggleWishlist, useStore } from "@/lib/store";

export default function BuyBox({ product, metal: controlled, onMetal }: { product: Product; metal?: Metal; onMetal?: (m: Metal) => void }) {
  const { wishlist } = useStore();
  const [own, setOwn] = useState<Metal>(product.metals[0]);
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : "");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);
  const metal = controlled ?? own;
  const saved = wishlist.includes(product.slug);
  const chip = (active: boolean) => `border px-3 py-2 text-xs ${active ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink"}`;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!size) return setError(true);
        addToCart({ slug: product.slug, metal, size, qty });
      }}
      className="space-y-4"
    >
      <fieldset>
        <legend className="mb-2 text-xs uppercase tracking-widest">Metal: {metal}</legend>
        <div className="flex flex-wrap gap-2">
          {product.metals.map((m) => (
            <button type="button" key={m} aria-pressed={m === metal} className={chip(m === metal)} onClick={() => (onMetal ?? setOwn)(m)}>
              {m}
            </button>
          ))}
        </div>
      </fieldset>
      {product.sizes.length > 1 ? (
        <fieldset>
          <legend className="mb-2 text-xs uppercase tracking-widest">Size</legend>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button type="button" key={s} aria-pressed={s === size} className={chip(s === size)} onClick={() => { setSize(s); setError(false); }}>
                {s}
              </button>
            ))}
          </div>
          {error ? <p role="alert" className="mt-2 text-sm text-red-700">Please choose a size.</p> : null}
        </fieldset>
      ) : null}
      <div className="flex flex-wrap gap-3">
        <Quantity value={qty} onChange={setQty} />
        <button className="btn flex-1">Add to cart</button>
      </div>
      <button type="button" onClick={() => toggleWishlist(product.slug)} aria-pressed={saved} className="link text-sm">
        {saved ? "♥ In your wishlist" : "♡ Add to wishlist"}
      </button>
    </form>
  );
}
