import Image from "next/image";
import Link from "next/link";

const CARDS = [
  { name: "Necklaces", image: "/categories/necklaces.jpg", href: "/shop?category=necklaces" },
  { name: "Rings", image: "/categories/rings.jpg", href: "/shop?category=rings" },
  { name: "Earrings", image: "/categories/earrings.jpg", href: "/shop?category=earrings" },
];

export default function CategoryCards() {
  return (
    <section aria-label="Shop by category" className="bg-[#f7f4f1] px-[30px] pb-[60px]">
      <ul className="mx-auto grid max-w-[82rem] wide:max-w-[1260px] gap-8 sm:grid-cols-3 sm:gap-[min(3.75rem,4vw)]">
        {CARDS.map((card) => (
          <li key={card.name}>
            <Link href={card.href} className="group relative block aspect-[420/641] overflow-hidden bg-[#012033]">
              {/* On hover the photo fades out to the navy card behind it. */}
              <Image
                src={card.image}
                alt=""
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none"
              />

              {/* Large faint first letter, shown on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-[49%] -translate-y-1/2 scale-75 text-center font-serif text-[clamp(6rem,15vw,13rem)] leading-none text-white opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-10 group-focus-visible:scale-100 group-focus-visible:opacity-10 motion-reduce:transition-none"
              >
                {card.name[0]}
              </span>

              {/* The name sits low on the photo and rises to the middle on hover. */}
              <h2 className="absolute inset-x-0 top-[64%] -translate-y-1/2 text-center text-[clamp(1.75rem,4vw,3.5rem)] text-white transition-all duration-500 group-hover:top-[49%] group-focus-visible:top-[49%] motion-reduce:transition-none">
                {card.name}
              </h2>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
