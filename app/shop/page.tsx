import type { Metadata } from "next";
import { Suspense } from "react";
import PageTitle from "@/components/PageTitle";
import Shop from "@/components/Shop";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <>
      <PageTitle eyebrow="Collections" title="All jewellery">Filter by piece, metal, stone or price.</PageTitle>
      <Suspense fallback={<p className="wrap py-20 text-center text-muted">Loading the collection…</p>}>
        <Shop />
      </Suspense>
    </>
  );
}
