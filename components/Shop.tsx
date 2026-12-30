"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import ProductCard from "./ProductCard";
import { CATEGORIES, METALS, STONES, money, products } from "@/lib/products";

const MAX = Math.max(...products.map((p) => p.price));
const PAGE = 9;

export default function Shop() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [shown, setShown] = useState(PAGE);
  const [list, setList] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const category = params.get("category") ?? "";
  const metal = params.get("metal") ?? "";
  const stone = params.get("stone") ?? "";
  const q = params.get("q") ?? "";
  const sort = params.get("sort") ?? "featured";
  const max = Number(params.get("max")) || MAX;

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setShown(PAGE);
    router.replace(`${pathname}?${next}`, { scroll: false });
  };

  const results = products
    .filter(
      (p) =>
        (!category || p.category === category) &&
        (!metal || p.metals.some((m) => m === metal)) &&
        (!stone || p.stone === stone) &&
        p.price <= max &&
        `${p.name} ${p.stone} ${p.blurb}`.toLowerCase().includes(q.toLowerCase()),
    )
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "newest") return Number(b.isNew) - Number(a.isNew);
      return Number(b.featured) - Number(a.featured);
    });

  const group = (title: string, key: string, current: string, options: [string, string][]) => (
    <fieldset>
      <legend className="eyebrow mb-3">{title}</legend>
      {[["", "All"] as [string, string], ...options].map(([value, label]) => (
        <label key={value} className="flex items-center gap-2 py-1 text-sm">
          <input type="radio" name={key} checked={current === value} onChange={() => update(key, value)} className="accent-ink" />
          {label}
        </label>
      ))}
    </fieldset>
  );

  return (
    <div className="wrap grid gap-10 py-12 md:grid-cols-[13rem_1fr]">
      <aside>
        <button className="btn-outline w-full md:hidden" aria-expanded={filtersOpen} onClick={() => setFiltersOpen(!filtersOpen)}>
          {filtersOpen ? "Hide filters" : "Show filters"}
        </button>
        <div className={`space-y-8 max-md:mt-6 ${filtersOpen ? "" : "max-md:hidden"}`}>
          <input type="search" defaultValue={q} key={q ? "q" : "empty"} onChange={(e) => update("q", e.target.value)} placeholder="Search the shop" aria-label="Search the shop" className="field" />
          {group("Category", "category", category, CATEGORIES.map((c) => [c.slug, `${c.name} (${products.filter((p) => p.category === c.slug).length})`]))}
          {group("Metal", "metal", metal, METALS.map((m) => [m, m]))}
          {group("Stone", "stone", stone, STONES.map((s) => [s, s]))}
          <label className="block">
            <span className="eyebrow mb-3 block">Up to {money(max)}</span>
            <input type="range" min={300} max={MAX} step={10} value={max} onChange={(e) => update("max", Number(e.target.value) >= MAX ? "" : e.target.value)} className="w-full accent-ink" />
          </label>
          <button className="link text-sm" onClick={() => { setShown(PAGE); router.replace(pathname, { scroll: false }); }}>Clear all filters</button>
        </div>
      </aside>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
          <p className="text-sm text-muted" aria-live="polite">{results.length} {results.length === 1 ? "piece" : "pieces"}</p>
          <div className="flex items-center gap-3">
            <button onClick={() => setList(!list)} className="border border-ink/20 px-3 py-2 text-sm">{list ? "Grid view" : "List view"}</button>
            <select value={sort} onChange={(e) => update("sort", e.target.value === "featured" ? "" : e.target.value)} aria-label="Sort" className="field !w-auto">
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>
        {results.length ? (
          <div className={list ? "space-y-5" : "grid grid-cols-2 gap-5 lg:grid-cols-3"}>
            {results.slice(0, shown).map((p) => <ProductCard key={p.slug} product={p} list={list} />)}
          </div>
        ) : (
          <p className="py-16 text-center text-muted">No pieces match these filters.</p>
        )}
        {results.length > shown ? (
          <div className="mt-10 text-center">
            <button onClick={() => setShown(shown + PAGE)} className="btn-outline">Load more</button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
