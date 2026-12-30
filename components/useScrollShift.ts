import { useEffect, type RefObject } from "react";

/**
 * Desktop only: sets --scroll on the element, running from -50 (just entering the screen)
 * to 50 (just leaving it). Multiply it by a speed in px to move things as the page scrolls.
 */
export function useScrollShift(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const enabled = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");

    const update = () => {
      const { top, height } = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight - top) / (window.innerHeight + height)));
      el.style.setProperty("--scroll", String(enabled.matches ? (progress - 0.5) * 100 : 0));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref]);
}
