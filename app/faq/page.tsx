import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";

export const metadata: Metadata = { title: "FAQ" };

const QUESTIONS = [
  ["How do I find my ring size?", "Wrap a strip of paper around your finger, mark the overlap and measure it in millimetres. Contact us and we will match it to a size."],
  ["Can I change the metal?", "Choose yellow, white or rose gold on the product page. Pearl pieces come in yellow and rose."],
  ["Do you resize rings?", "Most plain bands can be resized. Ask us before ordering if you are between sizes."],
  ["How do I use a discount code?", "Enter it in the order summary on the cart or checkout page."],
];

export default function FaqPage() {
  return (
    <>
      <PageTitle title="Frequently asked" />
      <div className="wrap max-w-3xl py-12">
        {QUESTIONS.map(([q, a]) => (
          <details key={q} name="faq" className="border-b border-ink/15 py-5">
            <summary className="font-serif text-2xl">{q}</summary>
            <p className="pt-3 text-muted">{a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
