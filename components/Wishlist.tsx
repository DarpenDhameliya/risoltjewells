"use client";

import Link from "next/link";
import ProductCard from "./ProductCard";
import { products } from "@/lib/products";
import { useHydrated, useStore } from "@/lib/store";

export default function Wishlist() {
  const { wishlist } = useStore();
  const items = products.filter((p) => wishlist.includes(p.slug));
  if (!useHydrated()) return <p className="wrap py-20 text-center text-muted">Loading…</p>;
  if (!items.length)
    return (
      <div className="wrap py-20 text-center">
        <p className="text-muted">Tap the heart on any piece to save it here.</p>
        <Link href="/shop" className="btn mt-6">Browse jewellery</Link>
      </div>
    );
  return (
    <div className="wrap grid grid-cols-2 gap-5 py-12 lg:grid-cols-4">
      {items.map((p) => <ProductCard key={p.slug} product={p} />)}
    </div>
  );
}
