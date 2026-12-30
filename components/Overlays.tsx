"use client";

import Link from "next/link";
import Modal from "./Modal";
import LineItem from "./LineItem";
import BuyBox from "./BuyBox";
import { ProductArt } from "./Art";
import { getProduct, money } from "@/lib/products";
import { setUI, totals, useStore, useUI } from "@/lib/store";

export default function Overlays() {
  const { cart } = useStore();
  const { cartOpen, quickView, toast } = useUI();
  const product = quickView ? getProduct(quickView) : undefined;
  const closeCart = () => setUI({ cartOpen: false });
  const closeQuick = () => setUI({ quickView: null });

  return (
    <>
      <Modal open={cartOpen} onClose={closeCart} label="Shopping cart" className="m-0 ml-auto h-dvh max-h-none w-md max-w-[92vw] bg-sand">
        <div className="flex h-full flex-col p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl">Your cart</h2>
            <button onClick={closeCart} aria-label="Close cart">✕</button>
          </div>
          {cart.length ? (
            <>
              <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto">
                {cart.map((l) => <LineItem key={`${l.slug}${l.metal}${l.size}`} line={l} />)}
              </ul>
              <div className="border-t border-ink/10 pt-4">
                <p className="mb-4 flex justify-between"><span>Subtotal</span><span>{money(totals(cart, "").subtotal)}</span></p>
                <div className="grid grid-cols-2 gap-3">
                  <Link href="/cart" onClick={closeCart} className="btn-outline">View cart</Link>
                  <Link href="/checkout" onClick={closeCart} className="btn">Checkout</Link>
                </div>
              </div>
            </>
          ) : (
            <div className="m-auto text-center">
              <p className="mb-4 text-muted">Your cart is empty.</p>
              <Link href="/shop" onClick={closeCart} className="btn">Browse jewellery</Link>
            </div>
          )}
        </div>
      </Modal>

      <Modal open={Boolean(product)} onClose={closeQuick} label="Quick view" className="m-auto w-[min(56rem,94vw)] bg-sand">
        {product ? (
          <div className="grid md:grid-cols-2">
            <ProductArt product={product} className="aspect-square w-full max-md:max-h-64" />
            <div className="p-6">
              <button onClick={closeQuick} className="float-right" aria-label="Close quick view">✕</button>
              <h2 className="text-3xl">{product.name}</h2>
              <p className="my-2 text-lg">{money(product.price)}</p>
              <p className="mb-4 text-sm text-muted">{product.blurb}</p>
              <BuyBox key={product.slug} product={product} />
              <Link href={`/product/${product.slug}`} onClick={closeQuick} className="link mt-4 inline-block text-sm">Full details</Link>
            </div>
          </div>
        ) : null}
      </Modal>

      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-40 flex justify-center">
        {toast ? <p className="bg-ink px-5 py-3 text-sm text-ivory shadow-lg">{toast}</p> : null}
      </div>
    </>
  );
}
