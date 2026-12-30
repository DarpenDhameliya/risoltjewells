"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useInView } from "./useInView";

type Props = {
  title: ReactNode;
  text: ReactNode;
  cta: string;
  href: string;
  image: string;
  alt: string;
  /** Colour of the band behind the photo. */
  band: string;
  /** Puts the photo on the right and the text on the left. */
  reverse?: boolean;
  /** Photo shape as width / height. */
  ratio?: string;
};

export default function FeatureBanner({ title, text, cta, href, image, alt, band, reverse = false, ratio = "357 / 543" }: Props) {
  const [ref, shown] = useInView<HTMLElement>();

  return (
    <section ref={ref} className="overflow-hidden bg-[#f7f4f1] px-5 py-16 text-[#0f2133] lg:py-24">
      {/* Two equal halves. On small screens the photo sits above the text. */}
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-0 wide:mx-auto wide:max-w-[1260px]">
        <div className={`flex justify-center ${reverse ? "lg:order-2 lg:justify-start lg:pl-[min(3.5rem,4vw)] wide:pl-24" : "lg:justify-end lg:pr-[min(3.5rem,4vw)] wide:pr-24"}`}>
          {/* Change the width here to make the whole image block bigger or smaller. */}
          <div className="relative w-full max-w-[30rem] lg:w-[min(30rem,38vw)] wide:w-[33rem] wide:max-w-none">
            {/* Tinted band behind the photo, running to the edge of the page on the outer side */}
            <div
              aria-hidden="true"
              className={`absolute inset-y-[13%] ${reverse ? "-left-[31%] -right-[100vw]" : "-left-[100vw] -right-[31%]"}`}
              style={{ backgroundColor: band }}
            />
            {/* The photo wipes in from its outer side (left, or right when reversed) while settling back from a slight zoom. */}
            <div
              className={`relative overflow-hidden transition-[clip-path] delay-300 duration-[1600ms] ease-out motion-reduce:transition-none ${
                shown ? "[clip-path:inset(0_0_0_0)]" : reverse ? "motion-safe:[clip-path:inset(0_0_0_100%)]" : "motion-safe:[clip-path:inset(0_100%_0_0)]"
              }`}
              style={{ aspectRatio: ratio }}
            >
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(min-width: 1024px) 33rem, 100vw"
                className={`object-cover transition-transform delay-300 duration-[2600ms] ease-out motion-reduce:transition-none ${
                  shown ? "scale-100" : "motion-safe:scale-125"
                }`}
              />
            </div>
          </div>
        </div>

        <div
          className={`relative text-center transition-opacity duration-[1200ms] motion-reduce:transition-none ${
            reverse ? "lg:order-1 lg:text-right wide:pr-20" : "lg:text-left wide:pl-20"
          } ${shown ? "opacity-100" : "motion-safe:opacity-0"}`}
        >
          <h2 className="text-[clamp(2.4rem,4.7vw,4rem)] leading-[1.18]">{title}</h2>
          <p className={`mx-auto mt-5 max-w-[24rem] font-serif text-[clamp(1.2rem,1.9vw,1.65rem)] italic ${reverse ? "lg:mr-0" : "lg:ml-0"}`}>{text}</p>
          <Link
            href={href}
            className="mt-6 inline-flex items-center gap-3 bg-white px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] transition-colors hover:bg-[#0f2133] hover:text-white"
          >
            <span aria-hidden="true" className="h-px w-4 bg-[#d8957a]" />
            {cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
