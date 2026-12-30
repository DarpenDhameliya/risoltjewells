"use client";

import Link from "next/link";
import { ProductArt } from "./Art";
import { money, type Product } from "@/lib/products";
import { setUI, toggleWishlist, useStore } from "@/lib/store";

export default function ProductCard({ product, list }: { product: Product; list?: boolean }) {
  const { wishlist } = useStore();
  const saved = wishlist.includes(product.slug);
  return (
    <article className={list ? "flex gap-5 border-b border-ink/10 pb-5" : ""}>
      <div className={`group relative overflow-hidden ${list ? "w-32 shrink-0 sm:w-56" : ""}`}>
        <Link href={`/product/${product.slug}`} aria-label={product.name} className="block">
          <ProductArt product={product} className="aspect-square w-full transition duration-500 group-hover:scale-105" />
        </Link>
        {product.isNew ? <span className="absolute left-3 top-3 bg-sand px-2 py-1 text-[10px] uppercase tracking-widest">New</span> : null}
        <button onClick={() => toggleWishlist(product.slug)} aria-pressed={saved} aria-label={`Wishlist ${product.name}`} className="absolute right-3 top-3 size-9 rounded-full bg-sand/90 text-lg text-gold">
          {saved ? "♥" : "♡"}
        </button>
        {!list ? (
          <button onClick={() => setUI({ quickView: product.slug })} className="absolute inset-x-3 bottom-3 bg-sand/95 py-2 text-xs uppercase tracking-widest transition focus:opacity-100 group-hover:opacity-100 md:opacity-0">
            Quick view
          </button>
        ) : null}
      </div>
      <div className={list ? "self-center" : "mt-3 text-center"}>
        <h3 className="text-xl">
          <Link href={`/product/${product.slug}`} className="hover:text-gold">{product.name}</Link>
        </h3>
        <p className="text-xs uppercase tracking-widest text-muted">{product.stone}</p>
        <p className="mt-1 text-sm">{money(product.price)}</p>
        {list ? (
          <>
            <p className="mt-2 text-sm text-muted">{product.blurb}</p>
            <button onClick={() => setUI({ quickView: product.slug })} className="link mt-2 text-sm">Quick view</button>
          </>
        ) : null}
      </div>
    </article>
  );
}
