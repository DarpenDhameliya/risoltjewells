import type { Metadata } from "next";
import GiftCard from "@/components/GiftCard";
import PageTitle from "@/components/PageTitle";

export const metadata: Metadata = { title: "Gift cards" };

export default function GiftCardsPage() {
  return (
    <>
      <PageTitle title="Gift cards">Let them choose their own sparkle.</PageTitle>
      <GiftCard />
    </>
  );
}
