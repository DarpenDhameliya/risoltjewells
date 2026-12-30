import type { Metadata } from "next";
import Prose from "@/components/Prose";

export const metadata: Metadata = { title: "Materials" };

export default function MaterialsPage() {
  return (
    <Prose
      title="Materials"
      intro="What goes into every piece."
      sections={[
        ["Gold", "Solid 14k and 18k gold in yellow, white and rose. We do not use plating."],
        ["Stones", "Diamonds, sapphires, emeralds and rubies chosen for life and colour. Ask us about origin and certificates."],
        ["Pearls", "Cultured pearls matched for lustre. Keep them away from perfume and store them flat."],
      ]}
    />
  );
}
