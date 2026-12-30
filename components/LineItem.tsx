"use client";

import Link from "next/link";
import Quantity from "./Quantity";
import Art, { ProductArt } from "./Art";
import { money, type Metal } from "@/lib/products";
import { lineInfo, removeLine, setQty, setUI, type Line } from "@/lib/store";

export default function LineItem({ line }: { line: Line }) {
  const info = lineInfo(line);
  const close = () => setUI({ cartOpen: false });
  return (
    <li className="flex gap-4 py-4">
      <Link href={info.href} onClick={close} className="shrink-0">
        {info.product ? (
          <ProductArt product={info.product} metal={line.metal as Metal} className="size-20" />
        ) : (
          <Art category="rings" stone="Diamond" metal="Yellow Gold" className="size-20" label={info.name} />
        )}
      </Link>
      <div className="min-w-0 flex-1">
        <Link href={info.href} onClick={close} className="font-serif text-xl hover:text-gold">{info.name}</Link>
        <p className="text-xs text-muted">{info.detail}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Quantity value={line.qty} onChange={(n) => setQty(line, n)} />
          <button onClick={() => removeLine(line)} className="link text-xs">Remove</button>
        </div>
      </div>
      <p className="text-sm">{money(info.price * line.qty)}</p>
    </li>
  );
}
