"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { useInView } from "./useInView";

const SLIDES = [
  { title: "Ancient Jewelry Collection", details: ["Light in weight", "14 Karat gold", "Opal"], model: "/ancient/model-1.webp", piece: "/ancient/piece-1.webp" },
  { title: "Arquiteqtura Jewelry Collection", details: ["Adjustable", "18 Karat gold", "Hand-crafted"], model: "/ancient/model-2.webp", piece: "/ancient/piece-2.webp" },
  { title: "Exuberant Jewelry Collection", details: ["19 Karat gold", "Pink Opal", "Made with love"], model: "/ancient/model-3.jpg", piece: "/ancient/piece-3.png" },
];

export default function AncientCollection() {
  const [ref, shown] = useInView<HTMLElement>();
  const [active, setActive] = useState(0);

  // Arrow keys move between the diamond dots.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + SLIDES.length) % SLIDES.length;
    setActive(next);
    e.currentTarget.querySelectorAll("button")[next].focus();
  };

  return (
    <section ref={ref} aria-label="Jewelry collections" className="overflow-hidden bg-[#f7f4f1] px-5 py-16 text-[#333f48] lg:px-11 lg:py-24">
      <div className="relative wide:mx-auto wide:max-w-[1260px]">
        {/* Beige band behind both columns */}
        <div aria-hidden="true" className="absolute inset-x-0 inset-y-[11.5%] bg-[#f1eae0]" />

        {/* All slides share one grid cell, so they cross-fade without the page jumping. */}
        <div className="relative grid">
          {SLIDES.map((slide, i) => {
            const visible = shown && i === active;
            return (
              <div
                key={slide.title}
                id={`collection-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`collection-tab-${i}`}
                className={`mx-auto grid w-full max-w-[75rem] items-start gap-8 transition-[opacity,visibility] duration-500 [grid-area:1/1] motion-reduce:transition-none lg:grid-cols-2 lg:gap-0 ${
                  i === active ? "visible" : "invisible"
                } ${visible ? "opacity-100" : "opacity-0"}`}
              >
                <div className="flex justify-center">
                  <Image
                    src={slide.model}
                    alt={`Model wearing a piece from the ${slide.title}`}
                    width={400}
                    height={600}
                    className="h-auto w-full max-w-[25rem] lg:w-[min(25rem,36vw)]"
                  />
                </div>

                <div
                  className={`pb-10 text-center transition-opacity duration-700 motion-reduce:transition-none lg:-mt-14 lg:pb-0 ${
                    visible ? "opacity-100 delay-500" : "opacity-0"
                  }`}
                >
                  <Image src={slide.piece} alt="" width={600} height={600} className="mx-auto h-auto w-full max-w-[22rem]" />
                  <h2 className="-mt-4 text-[clamp(1.75rem,3vw,2.6rem)]">{slide.title}</h2>
                  <p className="mt-3 font-serif text-lg italic">{slide.details.join("\u00a0\u00a0 · \u00a0\u00a0")}</p>
                  <Link
                    href="/shop?category=bracelets"
                    className="mt-8 inline-flex items-center gap-3 bg-white px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#0f2133] transition-colors hover:bg-[#0f2133] hover:text-white"
                  >
                    <span aria-hidden="true" className="h-px w-4 bg-[#d8957a]" />
                    Take a look
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Diamond dots that switch the slide */}
        <div
          role="tablist"
          aria-label="Choose a collection"
          onKeyDown={onKeyDown}
          className="relative flex justify-center pb-[15%] lg:absolute lg:right-3 lg:top-1/2 lg:-translate-y-1/2 lg:flex-col lg:pb-0"
        >
          {SLIDES.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              id={`collection-tab-${i}`}
              role="tab"
              aria-selected={i === active}
              aria-controls={`collection-panel-${i}`}
              aria-label={slide.title}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className="group p-2"
            >
              <span
                className={`block size-2 rotate-45 transition-colors ${i === active ? "bg-[#012033]" : "bg-[#012033]/10 group-hover:bg-[#012033]/40"}`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
