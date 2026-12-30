"use client";

import { useSyncExternalStore } from "react";
import { getProduct, type Metal } from "./products";

export type Line = { slug: string; metal: string; size: string; qty: number };
export type Order = { id: string; name: string; email: string; lines: Line[]; total: number; payment: string };
export type Review = { name: string; rating: number; text: string };

type Saved = {
  cart: Line[];
  wishlist: string[];
  coupon: string;
  order: Order | null;
  reviews: Record<string, Review[]>;
};
type UI = { cartOpen: boolean; quickView: string | null; toast: string };

const KEY = "risolt-store-v1";
const emptySaved: Saved = { cart: [], wishlist: [], coupon: "", order: null, reviews: {} };
const emptyUI: UI = { cartOpen: false, quickView: null, toast: "" };

let saved: Saved = emptySaved;
let ui: UI = emptyUI;
let loaded = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function read() {
  try {
    saved = { ...emptySaved, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    saved = emptySaved;
  }
  loaded = true;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      read();
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSaved() {
  if (!loaded) read();
  return saved;
}

function save(patch: Partial<Saved>) {
  saved = { ...getSaved(), ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(saved));
  } catch {
    // Storage can be blocked; the session still works in memory.
  }
  emit();
}

export function setUI(patch: Partial<UI>) {
  ui = { ...ui, ...patch };
  emit();
}

export const useStore = () => useSyncExternalStore(subscribe, getSaved, () => emptySaved);
export const useUI = () => useSyncExternalStore(subscribe, () => ui, () => emptyUI);
export const useHydrated = () => useSyncExternalStore(subscribe, () => true, () => false);

let toastTimer: ReturnType<typeof setTimeout>;
export function toast(message: string) {
  clearTimeout(toastTimer);
  setUI({ toast: message });
  toastTimer = setTimeout(() => setUI({ toast: "" }), 2600);
}

const same = (a: Line, b: Line) => a.slug === b.slug && a.metal === b.metal && a.size === b.size;

export function addToCart(line: Line) {
  const cart = getSaved().cart;
  const found = cart.find((l) => same(l, line));
  save({
    cart: found
      ? cart.map((l) => (same(l, line) ? { ...l, qty: Math.min(10, l.qty + line.qty) } : l))
      : [...cart, line],
  });
  setUI({ cartOpen: true, quickView: null });
}

export const setQty = (line: Line, qty: number) =>
  save({ cart: getSaved().cart.map((l) => (same(l, line) ? { ...l, qty: Math.max(1, Math.min(10, qty)) } : l)) });

export const removeLine = (line: Line) => save({ cart: getSaved().cart.filter((l) => !same(l, line)) });

export function toggleWishlist(slug: string) {
  const list = getSaved().wishlist;
  const has = list.includes(slug);
  save({ wishlist: has ? list.filter((s) => s !== slug) : [...list, slug] });
  toast(has ? "Removed from your wishlist" : "Saved to your wishlist");
}

export const setCoupon = (coupon: string) => save({ coupon });
export const placeOrder = (order: Order) => save({ order, cart: [], coupon: "" });
export const addReview = (slug: string, review: Review) => {
  const reviews = getSaved().reviews;
  save({ reviews: { ...reviews, [slug]: [review, ...(reviews[slug] ?? [])] } });
};

/** Gift cards are stored with the amount in `size`; everything else is looked up in the catalogue. */
export function lineInfo(line: Line) {
  if (line.slug === "gift-card") {
    return { name: "Digital Gift Card", price: Number(line.size) || 0, href: "/gift-cards", detail: "Sent by email", product: null };
  }
  const product = getProduct(line.slug);
  return {
    name: product?.name ?? "Unavailable item",
    price: product?.price ?? 0,
    href: `/product/${line.slug}`,
    detail: `${line.metal as Metal} · ${line.size}`,
    product: product ?? null,
  };
}

export const COUPONS: Record<string, number> = { SPARKLE10: 0.1 };

export function totals(cart: Line[], coupon: string, express = false) {
  const subtotal = cart.reduce((sum, l) => sum + lineInfo(l).price * l.qty, 0);
  const physical = cart.filter((l) => l.slug !== "gift-card").reduce((sum, l) => sum + lineInfo(l).price * l.qty, 0);
  const discount = Math.round(physical * (COUPONS[coupon] ?? 0) * 100) / 100;
  const shipping = physical === 0 ? 0 : express ? 35 : physical >= 500 ? 0 : 15;
  return { subtotal, discount, shipping, total: subtotal - discount + shipping };
}
