import type { Metadata } from "next";
import Prose from "@/components/Prose";

export const metadata: Metadata = { title: "Delivery" };

export default function DeliveryPage() {
  return (
    <Prose
      title="Delivery"
      intro="When your parcel arrives."
      sections={[
        ["Standard", "3 to 5 working days. Free on orders over \$500, otherwise \$15."],
        ["Express", "1 to 2 working days for \$35."],
        ["Gift cards", "Delivered by email, with no delivery charge."],
      ]}
    />
  );
}
