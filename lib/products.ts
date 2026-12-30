export type Category = "necklaces" | "rings" | "bracelets" | "earrings";
export type Metal = "Yellow Gold" | "White Gold" | "Rose Gold";
export type Stone = "Diamond" | "Sapphire" | "Emerald" | "Ruby" | "Pearl";

export type Product = {
  slug: string;
  name: string;
  category: Category;
  price: number;
  stone: Stone;
  metals: Metal[];
  sizes: string[];
  style: 0 | 1 | 2;
  isNew?: boolean;
  featured?: boolean;
  blurb: string;
};

export const METALS: Metal[] = ["Yellow Gold", "White Gold", "Rose Gold"];
export const STONES: Stone[] = ["Diamond", "Sapphire", "Emerald", "Ruby", "Pearl"];

export const CATEGORIES: { slug: Category; name: string; line: string }[] = [
  { slug: "necklaces", name: "Necklaces", line: "Fine chains and pendants that sit close to the heart." },
  { slug: "rings", name: "Rings", line: "Solitaires, bands and stacking pieces." },
  { slug: "bracelets", name: "Bracelets", line: "Supple links that move with your wrist." },
  { slug: "earrings", name: "Earrings", line: "From everyday studs to evening drops." },
];

const RING_SIZES = ["5", "6", "7", "8", "9"];
const CHAIN = ['16"', '18"', '20"'];
const WRIST = ["Small", "Medium", "Large"];
const ONE = ["One size"];

type Row = [string, Category, number, Stone, 0 | 1 | 2, string, ("new" | "featured")?];

const rows: Row[] = [
  ["Aurelia Pendant", "necklaces", 640, "Diamond", 0, "A single bright stone on a whisper-thin chain.", "featured"],
  ["Monsoon Drop", "necklaces", 880, "Sapphire", 1, "A deep blue pear that catches low light.", "new"],
  ["Lotus Strand", "necklaces", 520, "Pearl", 2, "One luminous pearl, set simply.", "featured"],
  ["Verdant Charm", "necklaces", 1150, "Emerald", 1, "Garden green framed by polished gold."],
  ["Solace Solitaire", "rings", 1490, "Diamond", 0, "The classic, with a slim and comfortable band.", "featured"],
  ["Ember Halo", "rings", 980, "Ruby", 1, "A warm red centre ringed with tiny brilliants.", "new"],
  ["Tidal Band", "rings", 420, "Sapphire", 2, "Small stones set in a row, made for stacking."],
  ["Meadow Ring", "rings", 760, "Emerald", 0, "Understated colour for every day.", "featured"],
  ["Rivulet Tennis", "bracelets", 1850, "Diamond", 0, "A continuous line of light around the wrist.", "featured"],
  ["Dawn Link", "bracelets", 590, "Ruby", 1, "Open links punctuated with rosy stones."],
  ["Harbour Chain", "bracelets", 470, "Sapphire", 2, "Relaxed, weighty and easy to wear.", "new"],
  ["Moonrise Bead", "bracelets", 390, "Pearl", 1, "Soft pearls spaced along a gold thread.", "featured"],
  ["Kindle Studs", "earrings", 540, "Diamond", 0, "The pair you will forget to take off.", "featured"],
  ["Rainfall Drops", "earrings", 720, "Sapphire", 1, "Gentle movement with every turn of the head."],
  ["Petal Pearls", "earrings", 310, "Pearl", 2, "Quiet, round and endlessly versatile.", "new"],
  ["Orchard Drops", "earrings", 830, "Emerald", 1, "Evening colour without the weight.", "featured"],
];

export const products: Product[] = rows.map(([name, category, price, stone, style, blurb, flag]) => ({
  slug: name.toLowerCase().replace(/\s+/g, "-"),
  name,
  category,
  price,
  stone,
  style,
  blurb,
  metals: stone === "Pearl" ? ["Yellow Gold", "Rose Gold"] : METALS,
  sizes: category === "rings" ? RING_SIZES : category === "necklaces" ? CHAIN : category === "bracelets" ? WRIST : ONE,
  isNew: flag === "new",
  featured: flag === "featured",
}));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const GIFT_AMOUNTS = [50, 100, 250, 500];

export const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
