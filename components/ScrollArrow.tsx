"use client";

import { useEffect, useRef } from "react";

// Pixels the arrow rises per percent of scroll (the original's speed of 2).
const SPEED = 2;

export default function ScrollArrow({ href }: { href: string }) {
  const ref = useRef<HTMLDivElement>(null);

  // Desktop only: the arrow drifts upwards once the hero is past halfway through the screen.
  useEffect(() => {
    const el = ref.current;
    const section = el?.parentElement;
    if (!el || !section) return;
    const enabled = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");

    const update = () => {
      const { top, height } = section.getBoundingClientRect();
      const progress = (window.innerHeight - top) / (window.innerHeight + height);
      const shift = Math.min(0.5, Math.max(0, progress - 0.5)) * 100 * SPEED;
      el.style.transform = `translateY(${enabled.matches ? -shift : 0}px)`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={ref} className="absolute -bottom-6 left-1/2 z-20 -translate-x-1/2">
      <a
        href={href}
        aria-label="Scroll down"
        className="flex animate-fade-down flex-col items-center px-3 text-ink/80 transition-transform duration-300 [animation-delay:400ms] hover:-translate-y-2 motion-reduce:animate-none"
      >
        <span className="block h-12 w-px bg-current" />
        <svg aria-hidden="true" width="9" height="6" viewBox="0 0 9 6" className="block fill-current">
          <path d="M4.5 6L0 0H9L4.5 6Z" />
        </svg>
      </a>
    </div>
  );
}
