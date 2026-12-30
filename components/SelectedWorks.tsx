import Image from "next/image";
import Link from "next/link";

// Placeholder content: replace the images, names, prices and links here.
const WORKS = [
  { name: "Splash Golden Necklace", price: "$369.00", tags: ["golden", "necklaces"], image: "/selected/necklace.png", height: 300, href: "/product/aurelia-pendant" },
  { name: "Monochrome Ring", price: "$229.00", tags: ["golden", "ring"], image: "/selected/ring.png", height: 196, href: "/product/meadow-ring" },
  { name: "Portlligat Golden Earrings", price: "$119.00", tags: ["earrings", "golden"], image: "/selected/earrings.png", height: 300, href: "/product/petal-pearls" },
  { name: "Miro Jewelry Golden Bracelet", price: "$219.00", tags: ["bracelet", "golden"], image: "/selected/bracelet.png", height: 196, href: "/product/dawn-link" },
];


export default function SelectedWorks() {
  return (
    <section aria-label="Selected works" className="overflow-hidden bg-[#f7f4f1] px-5 pt-4 pb-20 text-[#0f2133] lg:pb-32">
      <div className="mx-auto max-w-[63rem] wide:max-w-[1260px]">
        <h2 className="mb-3.5 text-[2rem] wide:text-[2.25rem]">Selected works:</h2>

        <ul className="grid grid-cols-2 items-start gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-12 wide:gap-x-[60px]">
          {WORKS.map((work) => (
            <li key={work.name}>
              <Link href={work.href} className="group block">
                <span className="block overflow-hidden bg-white">
                  <Image
                    src={work.image}
                    alt={work.name}
                    width={216}
                    height={work.height}
                    className="h-auto w-full transition duration-500 group-hover:scale-105"
                  />
                </span>

                <span className="mt-[1.4rem] flex items-start justify-between gap-3 text-xs font-bold uppercase leading-[15px] wide:text-sm wide:leading-[18px]">
                  <span className="max-w-[10rem]">{work.name}</span>
                  <span>{work.price}</span>
                </span>
                <span className="block text-xs leading-[15px] wide:text-sm wide:leading-[18px] text-[#0f2133]/75">{work.tags.join("  ·  ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
