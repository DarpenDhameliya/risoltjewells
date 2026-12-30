import Image from "next/image";
import Link from "next/link";
import ScrollArrow from "./ScrollArrow";

export default function Hero() {
  return (
    <section aria-label="Highlights" className="relative flex animate-fade flex-col bg-[#f7f4f1] [animation-delay:500ms] motion-reduce:animate-none md:h-[calc(100svh-6.5rem)] md:min-h-[32rem]">
      <div className="relative aspect-[4/5] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[68%]">
        <Image
          src="/hero/hero.jpg"
          alt="Hands with gold rings and a bracelet beside layered gold necklaces"
          fill
          preload
          sizes="(min-width: 768px) 68vw, 100vw"
          className="object-cover"
        />
        {/* Fades the photo's left edge into the background so it reads as one full-width picture. */}
        <div className="absolute inset-y-0 left-0 hidden w-2/5 bg-linear-to-r from-[#f7f4f1] to-transparent md:block" />
      </div>

      <div className="relative px-7 py-12 md:my-auto md:w-1/2 md:py-0 lg:pl-24 wide:mx-auto wide:w-full wide:max-w-[1260px] wide:px-9">
        <div className="animate-fade-slow motion-reduce:animate-none wide:w-1/2">
          <h1 className="text-6xl leading-[0.95] tracking-[-0.025em] lg:text-8xl wide:text-[7rem]">
            finest
            <br />
            jewelry,
          </h1>
          <h2 className="mt-6 animate-fade-down text-2xl italic tracking-[0.06em] wide:text-3xl [animation-delay:400ms] motion-reduce:animate-none">
            inspired by our life.
          </h2>
          <Link
            href="/shop"
            className="mt-9 inline-flex animate-fade items-center gap-3 bg-white px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0f2133] transition-colors [animation-delay:550ms] hover:bg-[#0f2133] hover:text-white motion-reduce:animate-none"
          >
            <span aria-hidden="true" className="h-px w-4 bg-[#d8957a]" />
            Explore Now
          </Link>
        </div>
      </div>

      {/* <ScrollArrow href="#story" /> */}
    </section>
  );
}
