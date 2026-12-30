import type { Metadata } from "next";
import Prose from "@/components/Prose";

export const metadata: Metadata = { title: "Our story" };

export default function AboutPage() {
  return (
    <Prose
      title="Our story"
      intro="A small house with a simple idea: fine pieces should be worn, not stored."
      sections={[
        ["How we design", "We begin with how a piece will feel after a full day. Low settings, smooth edges and secure clasps come first."],
        ["How we make", "Each design is finished and checked by hand before it is boxed."],
        ["What we promise", "Clear prices, honest descriptions and help long after the sale."],
      ]}
    />
  );
}
