"use client";

import Link from "next/link";
import { useState } from "react";
import BuyBox from "./BuyBox";
import { ProductArt } from "./Art";
import { money, type Metal, type Product } from "@/lib/products";
import { addReview, useStore } from "@/lib/store";

const VIEWS = ["Front", "Detail", "Evening light"];

export default function ProductView({ product }: { product: Product }) {
  const [view, setView] = useState(0);
  const [metal, setMetal] = useState<Metal>(product.metals[0]);
  const reviews = useStore().reviews[product.slug] ?? [];

  const sections: [string, string][] = [
    ["Description", product.blurb],
    ["Details", `${product.stone} set in solid gold, available in ${product.metals.join(", ")}. Each piece is finished and checked by hand.`],
    ["Delivery & returns", "Standard delivery takes 3–5 working days and is free over $500. Unworn pieces can be returned within 30 days."],
  ];

  return (
    <div className="wrap py-10">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
        <Link href="/">Home</Link> / <Link href="/shop">Shop</Link> /{" "}
        <Link href={`/shop?category=${product.category}`} className="capitalize">{product.category}</Link> / {product.name}
      </nav>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <div
            className="group overflow-hidden"
            onMouseMove={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty("--x", `${((e.clientX - box.left) / box.width) * 100}%`);
              e.currentTarget.style.setProperty("--y", `${((e.clientY - box.top) / box.height) * 100}%`);
            }}
          >
            <ProductArt product={product} metal={metal} view={view} className="aspect-square w-full origin-[var(--x,50%)_var(--y,50%)] transition-transform group-hover:scale-150" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {VIEWS.map((label, i) => (
              <button key={label} onClick={() => setView(i)} aria-label={label} aria-pressed={view === i} className={`border-2 ${view === i ? "border-gold" : "border-transparent"}`}>
                <ProductArt product={product} metal={metal} view={i} className="aspect-square w-full" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow">{product.stone}</p>
          <h1 className="mt-2 text-4xl sm:text-5xl">{product.name}</h1>
          <p className="my-4 text-xl">{money(product.price)}</p>
          <BuyBox product={product} metal={metal} onMetal={setMetal} />
          <div className="mt-8 border-t border-ink/10">
            {sections.map(([title, text], i) => (
              <details key={title} open={i === 0} className="border-b border-ink/10 py-4">
                <summary className="text-sm uppercase tracking-widest">{title}</summary>
                <p className="pt-3 text-sm text-muted">{text}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-16 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-3xl">Reviews ({reviews.length})</h2>
          {reviews.length ? (
            <ul className="space-y-4">
              {reviews.map((r, i) => (
                <li key={i} className="border-b border-ink/10 pb-3">
                  <p className="text-gold" aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
                  <p className="text-sm">{r.text}</p>
                  <p className="text-xs text-muted">{r.name}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">No reviews yet. Be the first.</p>
          )}
        </div>
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            addReview(product.slug, { name: String(data.get("name")), rating: Number(data.get("rating")), text: String(data.get("text")) });
            e.currentTarget.reset();
          }}
        >
          <h3 className="text-2xl">Write a review</h3>
          <input name="name" required placeholder="Your name" aria-label="Your name" className="field" />
          <select name="rating" aria-label="Rating" className="field" defaultValue="5">
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}
          </select>
          <textarea name="text" required rows={3} placeholder="Your review" aria-label="Your review" className="field" />
          <button className="btn-outline">Submit review</button>
        </form>
      </section>
    </div>
  );
}
