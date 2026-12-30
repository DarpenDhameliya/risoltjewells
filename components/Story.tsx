"use client";

import { useInView } from "./useInView";
import { useScrollShift } from "./useScrollShift";

// Each big word sits in the normal flow, so the space above and below stays the same on every screen.
const WORD =
  "pointer-events-none w-fit select-none whitespace-nowrap font-serif leading-none text-[#b08e7a]/[0.14]";

export default function Story() {
  const [ref, shown] = useInView<HTMLElement>();

  // As the page scrolls, "jewelry" slides left and "selection" slides right.
  useScrollShift(ref);

  return (
    // Top padding is much larger than bottom: the empty space inside "selection" and above "Selected works:" makes up the difference.
    <section ref={ref} id="story" aria-label="Our story" className="relative scroll-mt-18 overflow-hidden bg-[#f7f4f1] pt-[5.75rem] pb-2 text-center text-[#333f48]">
      <p aria-hidden="true" className={`${WORD} ml-[1%] translate-x-[calc(var(--scroll,0)*-0.7px)] text-[clamp(5.5rem,19vw,19rem)] wide:text-[clamp(14rem,12vw,16rem)]`}>
        jewelry
      </p>

      {/* The statement overlaps the two words slightly. */}
      <p
        className={`relative z-10 mx-auto -mt-[2vw] -mb-[5vw] max-w-[44rem] px-6 font-serif text-[1.45rem] leading-[1.55] transition-opacity duration-1000 motion-reduce:transition-none sm:text-[1.8rem] lg:text-[2.15rem] wide:-mt-8 wide:-mb-20 ${
          shown ? "opacity-100" : "motion-safe:opacity-0"
        }`}
      >
        It has always been to produce awesome products for the dynamic urban lifestyle of the modern woman.
      </p>

      <p aria-hidden="true" className={`${WORD} mr-[1%] ml-auto translate-x-[calc(var(--scroll,0)*0.7px)] text-[clamp(5.5rem,18vw,18rem)] wide:text-[clamp(13rem,11vw,15rem)]`}>
        selection
      </p>
    </section>
  );
}
