import type { Metadata } from "next";
import Prose from "@/components/Prose";

export const metadata: Metadata = { title: "Returns" };

export default function ReturnsPage() {
  return (
    <Prose
      title="Returns"
      intro="If it is not right, send it back."
      sections={[
        ["30 days", "Return unworn pieces in their original box within 30 days of delivery."],
        ["Exceptions", "Engraved, custom and resized pieces cannot be returned unless faulty."],
        ["Refunds", "Refunds go to your original payment method once the piece has been checked."],
      ]}
    />
  );
}
