import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import Wishlist from "@/components/Wishlist";

export const metadata: Metadata = { title: "Wishlist" };

export default function WishlistPage() {
  return (
    <>
      <PageTitle title="Your wishlist" />
      <Wishlist />
    </>
  );
}
