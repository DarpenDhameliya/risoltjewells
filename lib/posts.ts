export type Post = { slug: string; title: string; tag: string; date: string; excerpt: string; body: string[] };

export const posts: Post[] = [
  {
    slug: "reading-a-diamond",
    title: "Reading a diamond without a loupe",
    tag: "Guides",
    date: "12 November 2026",
    excerpt: "Cut, colour, clarity and carat, explained by what your eye actually notices.",
    body: [
      "Of the four qualities, cut does the most for how a stone looks. A well cut diamond returns light evenly and looks lively even in a dim room.",
      "Colour and clarity matter, but differences between neighbouring grades are hard to see once a stone is set. Compare stones face up, at arm's length, in daylight.",
      "Carat is weight, not size. Two stones of equal weight can look different across the top, so ask for the measurements in millimetres.",
    ],
  },
  {
    slug: "caring-for-gold",
    title: "Ten quiet minutes of gold care",
    tag: "Care",
    date: "28 October 2026",
    excerpt: "Warm water, mild soap and a soft brush will do most of the work.",
    body: [
      "Soak your piece in warm water with a drop of mild soap. Brush gently around the setting, where lotion and dust collect.",
      "Rinse in a bowl, not over an open drain, and dry with a lint-free cloth.",
      "Skip the soap bath for pearls. Wipe them with a damp cloth and let them rest flat.",
    ],
  },
  {
    slug: "layering-necklaces",
    title: "Layering necklaces that stay untangled",
    tag: "Style",
    date: "3 October 2026",
    excerpt: "Vary the length, vary the weight, and give each chain room.",
    body: [
      "Start with three lengths at least five centimetres apart. Put the heaviest pendant on the longest chain.",
      "Mixing metals is fine. Repeat each colour twice, on your ears or wrist, so it looks intended.",
      "Fasten each chain before storing it, and hang them separately.",
    ],
  },
];
