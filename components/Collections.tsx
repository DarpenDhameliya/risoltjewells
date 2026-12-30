"use client";

import Image from "next/image";
import { useInView } from "./useInView";

export default function Collections() {
  const [ref, shown] = useInView<HTMLElement>();

  return (
    <section ref={ref} aria-labelledby="collections-title" className="overflow-hidden bg-[#f7f4f1] px-[30px] pb-[60px] text-center">
      <div className="relative flex justify-center">
        {/* The word sits behind the hand; 45% down the hand is where its baseline falls. */}
        <h2
          id="collections-title"
          className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-[78%] whitespace-nowrap text-[clamp(4.275rem,19.95vw,17.1rem)] leading-none text-[#ddb4a0]"
        >
          collections
        </h2>
        <Image
          src="/collections/hand.webp"
          alt="Hand wearing a pearl bracelet"
          width={169}
          height={524}
          className={`relative h-auto w-[clamp(5.7rem,22.8vw,10.034rem)] transition duration-1000 ease-out motion-reduce:transition-none ${
            shown ? "translate-y-0 opacity-100" : "motion-safe:translate-y-24 motion-safe:opacity-0"
          }`}
        />
      </div>

      <p
        className={`mt-9 font-serif text-[clamp(1.25rem,2.6vw,2.25rem)] leading-[1.55] text-[#333f48] transition-opacity delay-200 duration-[2000ms] motion-reduce:transition-none ${
          shown ? "opacity-100" : "motion-safe:opacity-0"
        }`}
      >
        Inspired by our multi-ethnic life,
        <br />
        we create fine jewelry to share our wonderful tales…
      </p>
    </section>
  );
}
