"use client";

import Link from "next/link";
import { useRef } from "react";
import { useScrollShift } from "./useScrollShift";

const COLUMNS: [string, [string, string][]][] = [
  ["About", [["our story", "/about"], ["journal", "/journal"], ["our materials", "/materials"], ["contact us", "/contact"]]],
  ["Store", [["collections", "/shop"], ["gift cards", "/gift-cards"], ["wishlist", "/wishlist"]]],
  ["Care", [["delivery", "/delivery"], ["returns & cancellations", "/returns"], ["faq", "/faq"]]],
];

// Replace these with the Risolt Diamond profile addresses.
const SOCIAL = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" strokeLinecap="round" strokeWidth="2.5" />
      </g>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: <path fill="currentColor" d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.800c0-2.500 1.500-3.900 3.800-3.900 1.100 0 2.200.200 2.200.200v2.500h-1.300c-1.200 0-1.600.800-1.600 1.600V12h2.800l-.400 2.900h-2.300v7A10 10 0 0 0 12 2z" />,
  },
  {
    label: "Pinterest",
    href: "https://www.pinterest.com/",
    icon: <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M8.500 14C6 11 7.500 5.500 12.500 5.500c6 0 6 10 .500 10-1.500 0-2.500-1-2.500-1M12 9.500 8.500 21" />,
  },
];

const WATERMARK = "pointer-events-none absolute select-none whitespace-nowrap font-serif text-[clamp(2.75rem,10vw,9.5rem)] leading-none text-[#b08e7a]/[0.14]";

export default function Footer() {
  // As the page scrolls, the two big lines drift in opposite directions.
  const ref = useRef<HTMLElement>(null);
  useScrollShift(ref);

  return (
    <footer ref={ref} className="relative overflow-hidden bg-[#f7f4f1] px-5 pt-24 pb-8 text-center text-[#0f2133]">
      <p aria-hidden="true" className={`${WATERMARK} bottom-[calc(4.5rem+1em)] left-[5%] translate-x-[calc(var(--scroll,0)*-0.9px)]`}>
        Softly worn,
      </p>
      <p aria-hidden="true" className={`${WATERMARK} bottom-[4.5rem] left-[22%] wide:left-auto wide:right-[2%] translate-x-[calc(var(--scroll,0)*0.7px)]`}>
        always remembered
      </p>

      <div className="relative">
        <Link href="/" className="whitespace-nowrap font-serif text-2xl uppercase tracking-[0.18em] max-sm:text-lg">
          Risolt <span className="text-gold">◆</span> Diamond
        </Link>

        <div className="mx-auto mt-10 grid max-w-[47rem] gap-10 sm:grid-cols-3 wide:max-w-[62rem]">
          {COLUMNS.map(([title, links]) => (
            <div key={title}>
              <p className="text-xs font-bold uppercase tracking-[0.1em]">{title}</p>
              <ul className="mt-4 space-y-1.5 text-xs">
                {links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="hover:text-gold">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <ul className="mt-36 flex justify-center gap-10">
          {SOCIAL.map(({ label, href, icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="block transition duration-300 hover:scale-90 hover:text-gold">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">{icon}</svg>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-36 text-[10px] text-[#0f2133]/70">Copyright © 2026 Risolt Diamond. All rights reserved.</p>
      </div>
    </footer>
  );
}
