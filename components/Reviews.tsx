import Image from "next/image";

// Placeholders: replace each one with a real customer's words, name, rating and photo (with their permission).
const PLACEHOLDER = "Placeholder review. Add a real customer's words here: what they bought, how it looks and how it feels to wear.";

const REVIEWS: { name: string; text: string; rating: number; image: string }[] = [
  { name: "Customer name", text: PLACEHOLDER, rating: 5, image: "/categories/rings.jpg" },
  { name: "Customer name", text: PLACEHOLDER, rating: 5, image: "/categories/necklaces.jpg" },
  { name: "Customer name", text: PLACEHOLDER, rating: 5, image: "/ancient/model-1.webp" },
  { name: "Customer name", text: PLACEHOLDER, rating: 5, image: "/categories/earrings.jpg" },
];

export default function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="bg-[#f7f4f1] px-5 py-16 text-[#0f2133] lg:px-12 lg:py-20">
      <div className="mx-auto wide:max-w-[1260px]">
        <h2 id="reviews-title" className="text-[2rem] wide:text-[2.25rem]">Loved by our customers</h2>
        <p className="mt-1 text-sm">Real stories from the people who wear our jewellery.</p>

        {/* Swipes sideways on phones; four across on larger screens. */}
        <ul className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto lg:grid lg:grid-cols-4">
          {REVIEWS.map((review, i) => (
            <li key={i} className="flex w-[80%] shrink-0 snap-start flex-col border border-[#0f2133]/10 bg-white p-3 sm:w-[45%] lg:w-auto">
              <div className="relative aspect-square overflow-hidden">
                <Image src={review.image} alt="" fill sizes="(min-width: 1024px) 25vw, 80vw" className="object-cover" />
              </div>

              <figure className="flex flex-1 flex-col px-1.5 pt-4 pb-2">
                <blockquote className="text-[13px] leading-[1.3rem] text-[#0f2133]/70">{review.text}</blockquote>
                <p role="img" aria-label={`${review.rating} out of 5 stars`} className="mt-2 tracking-[0.2em] text-[#d8957a]">
                  {"★".repeat(review.rating)}
                  <span className="text-[#0f2133]/15">{"★".repeat(5 - review.rating)}</span>
                </p>
                <figcaption className="mt-auto pt-4 font-serif text-lg">{review.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
