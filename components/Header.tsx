"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Modal from "./Modal";
import { ProductArt } from "./Art";
import { CATEGORIES, money, products } from "@/lib/products";
import { setUI, totals, useStore } from "@/lib/store";

const NAV = [
  {
    label: "Shop",
    href: "/shop",
    items: [["All jewellery", "/shop"], ...CATEGORIES.map((c) => [c.name, `/shop?category=${c.slug}`]), ["Gift cards", "/gift-cards"]],
  },
  { label: "About", href: "/about", items: [["Our story", "/about"], ["Materials", "/materials"], ["Journal", "/journal"]] },
  { label: "Care", href: "/contact", items: [["Contact", "/contact"], ["Delivery", "/delivery"], ["Returns", "/returns"], ["FAQ", "/faq"]] },
];

export default function Header() {
  const { cart, wishlist } = useStore();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [hidden, setHidden] = useState(false);

  // Scrolling down hides the header, scrolling up shows it. It always shows at the top of the page.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 120) setHidden(false);
      else if (Math.abs(y - lastY) < 8) return; // ignore tiny, jittery movements
      else setHidden(y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const count = cart.reduce((n, l) => n + l.qty, 0);
  const results = query.trim()
    ? products.filter((p) => `${p.name} ${p.stone} ${p.category}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 6)
    : [];
  const closeSearch = () => {
    setSearch(false);
    setQuery("");
  };

  return (
    <>
      <p className="bg-ink px-4 py-2 text-center text-xs tracking-widest text-ivory">
        Free standard delivery over $500 · Use code SPARKLE10 for 10% off
      </p>
      <header
        className={`sticky top-0 z-30 border-b border-ink/10 bg-sand/95 backdrop-blur transition-transform delay-150 duration-500 ease-out has-focus-visible:translate-y-0 motion-reduce:transition-none ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="wrap wide:max-w-[1324px] flex h-18 items-center justify-between gap-2 sm:gap-4">
          <button className="text-sm uppercase tracking-widest md:hidden" onClick={() => setMenu(true)}>
            Menu
          </button>
          <Link href="/" className="font-serif text-2xl tracking-[0.18em] uppercase whitespace-nowrap max-sm:text-sm max-sm:tracking-normal">
            Risolt <span className="text-gold">◆</span> Diamond
          </Link>
          <nav aria-label="Main" className="hidden gap-8 md:flex">
            {NAV.map((group) => (
              <div key={group.label} className="group relative py-6">
                <Link href={group.href} className="text-sm uppercase tracking-widest hover:text-gold">
                  {group.label}
                </Link>
                <ul className="invisible absolute left-0 top-full min-w-48 border border-ink/10 bg-sand py-2 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {group.items.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="block px-5 py-2 text-sm hover:bg-sand" onClick={(e) => e.currentTarget.blur()}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="flex items-center gap-2 whitespace-nowrap text-sm sm:gap-4">
            <button onClick={() => setSearch(true)} className="hover:text-gold">Search</button>
            <Link href="/wishlist" className="hover:text-gold max-sm:hidden">Wishlist ({wishlist.length})</Link>
            <button onClick={() => setUI({ cartOpen: true })} className="hover:text-gold">Cart ({count})</button>
          </div>
        </div>
      </header>

      <Modal open={menu} onClose={() => setMenu(false)} label="Menu" className="m-0 h-dvh max-h-none w-80 max-w-[85vw] overflow-y-auto bg-sand p-6">
        <button onClick={() => setMenu(false)} className="mb-6 text-sm uppercase tracking-widest">Close ✕</button>
        {NAV.map((group) => (
          <details key={group.label} className="border-b border-ink/10 py-3" open={group.label === "Shop"}>
            <summary className="font-serif text-2xl">{group.label}</summary>
            {group.items.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setMenu(false)} className="block py-2 pl-3 text-sm">
                {label}
              </Link>
            ))}
          </details>
        ))}
        <Link href="/wishlist" onClick={() => setMenu(false)} className="mt-4 block text-sm">Wishlist ({wishlist.length})</Link>
      </Modal>

      <Modal open={search} onClose={closeSearch} label="Search" className="mx-auto mt-20 w-[min(40rem,92vw)] bg-sand p-6">
        <div className="flex gap-3">
          <input autoFocus type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search rings, sapphire, pearl…" aria-label="Search products" className="field" />
          <button onClick={closeSearch} aria-label="Close search">✕</button>
        </div>
        <ul className="mt-4 divide-y divide-ink/10">
          {results.map((p) => (
            <li key={p.slug}>
              <Link href={`/product/${p.slug}`} onClick={closeSearch} className="flex items-center gap-4 py-3 hover:text-gold">
                <ProductArt product={p} className="size-14" />
                <span className="flex-1 font-serif text-xl">{p.name}</span>
                <span className="text-sm">{money(p.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
        {query.trim() && !results.length ? <p className="py-4 text-sm text-muted">Nothing matches “{query}”.</p> : null}
        <p className="sr-only" aria-live="polite">{query.trim() ? `${results.length} results` : ""}</p>
        {cart.length ? <p className="mt-3 text-xs text-muted">Cart subtotal: {money(totals(cart, "").subtotal)}</p> : null}
      </Modal>
    </>
  );
}
