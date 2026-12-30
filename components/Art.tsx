import { useId } from "react";
import type { Category, Metal, Product, Stone } from "@/lib/products";

const METAL: Record<Metal, [string, string, string]> = {
  "Yellow Gold": ["#fbeab0", "#c99a3c", "#8a6420"],
  "White Gold": ["#ffffff", "#c3c8cf", "#7d848f"],
  "Rose Gold": ["#ffe0d4", "#d4957f", "#9b5f4d"],
};

const STONE: Record<Stone, [string, string, string]> = {
  Diamond: ["#ffffff", "#d6e9f5", "#8fb0c6"],
  Sapphire: ["#9dbcff", "#2a55b8", "#112a66"],
  Emerald: ["#a5ecc8", "#168a5c", "#07492f"],
  Ruby: ["#ffb0bd", "#c0183c", "#6d071f"],
  Pearl: ["#ffffff", "#f1e8dd", "#bfae9c"],
};

const TONES: Record<Category, [string, string]> = {
  necklaces: ["#f4efe6", "#dfd3c0"],
  rings: ["#e8eeea", "#c5d3ca"],
  bracelets: ["#f3e9e6", "#e0cac3"],
  earrings: ["#e9ebf1", "#ccd1de"],
};

type Props = {
  category: Category;
  stone: Stone;
  metal: Metal;
  style?: number;
  view?: number;
  className?: string;
  label?: string;
};

export default function Art({ category, stone, metal, style = 0, view = 0, className, label }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const m = `url(#m${id})`;
  const [light, mid, dark] = STONE[stone];

  const gem = (x: number, y: number, r: number, shape: number) => {
    if (stone === "Pearl") return <circle cx={x} cy={y} r={r} fill={`url(#p${id})`} />;
    const pts =
      shape === 1
        ? [[0, -1.35], [0.62, -0.45], [0.9, 0.3], [0.55, 0.92], [0, 1.1], [-0.55, 0.92], [-0.9, 0.3], [-0.62, -0.45]]
        : shape === 2
          ? [[-0.55, -1.1], [0.55, -1.1], [0.85, -0.75], [0.85, 0.75], [0.55, 1.1], [-0.55, 1.1], [-0.85, 0.75], [-0.85, -0.75]]
          : [[0, -1], [0.71, -0.71], [1, 0], [0.71, 0.71], [0, 1], [-0.71, 0.71], [-1, 0], [-0.71, -0.71]];
    const outer = pts.map(([a, b]) => [x + a * r, y + b * r]);
    const inner = pts.map(([a, b]) => [x + a * r * 0.52, y + b * r * 0.52]);
    return (
      <g>
        <polygon points={outer.join(" ")} fill={mid} stroke={m} strokeWidth={Math.max(2, r * 0.14)} strokeLinejoin="round" />
        {outer.map((p, i) => {
          const next = (i + 1) % outer.length;
          return (
            <polygon
              key={i}
              points={[p, outer[next], inner[next], inner[i]].join(" ")}
              fill={[light, mid, dark, mid][i % 4]}
              opacity={0.85}
            />
          );
        })}
        <polygon points={inner.join(" ")} fill={light} opacity={0.7} />
      </g>
    );
  };

  const beads = (count: number, fn: (i: number, t: number) => React.ReactNode) =>
    Array.from({ length: count }, (_, i) => <g key={i}>{fn(i, i / count)}</g>);

  let piece: React.ReactNode;
  if (category === "rings") {
    piece = (
      <g>
        <ellipse cx="200" cy="232" rx="92" ry="86" fill="none" stroke={m} strokeWidth={style === 2 ? 26 : 16} />
        <ellipse cx="200" cy="232" rx="82" ry="76" fill="none" stroke="#000" strokeOpacity=".12" strokeWidth="2" />
        {style === 2
          ? [-52, -26, 0, 26, 52].map((dx) => <g key={dx}>{gem(200 + dx, 148 + (dx * dx) / 190, 12, 0)}</g>)
          : null}
        {style === 1 ? beads(14, (_, t) => gem(200 + 46 * Math.cos(t * 6.283), 136 + 46 * Math.sin(t * 6.283), 8, 0)) : null}
        {style !== 2 ? gem(200, 136, style === 1 ? 32 : 40, stone === "Emerald" ? 2 : 0) : null}
      </g>
    );
  } else if (category === "necklaces") {
    piece = (
      <g>
        <path d="M70 40 C 82 170, 150 232, 200 240 C 250 232, 318 170, 330 40" fill="none" stroke={m} strokeWidth="5" strokeDasharray={style === 2 ? "1 9" : "9 3"} strokeLinecap="round" />
        <circle cx="200" cy="247" r="9" fill="none" stroke={m} strokeWidth="4" />
        {style === 1 ? gem(200, 298, 32, 1) : gem(200, style === 2 ? 284 : 286, style === 2 ? 32 : 28, 0)}
      </g>
    );
  } else if (category === "bracelets") {
    piece = (
      <g transform="rotate(-12 200 200)">
        <ellipse cx="200" cy="200" rx="135" ry="86" fill="none" stroke={m} strokeWidth={style === 2 ? 4 : 6} />
        {style === 0
          ? beads(34, (_, t) => gem(200 + 135 * Math.cos(t * 6.283), 200 + 86 * Math.sin(t * 6.283), 10, 0))
          : style === 1
            ? beads(9, (_, t) => gem(200 + 135 * Math.cos(t * 6.283), 200 + 86 * Math.sin(t * 6.283), 16, 0))
            : beads(18, (i, t) => (
                <g transform={`rotate(${i % 2 ? 20 : -20} ${200 + 135 * Math.cos(t * 6.283)} ${200 + 86 * Math.sin(t * 6.283)})`}>
                  <ellipse cx={200 + 135 * Math.cos(t * 6.283)} cy={200 + 86 * Math.sin(t * 6.283)} rx="25" ry="14" fill="none" stroke={m} strokeWidth="7" />
                </g>
              ))}
        {style === 2 ? gem(200, 286, 22, 2) : null}
      </g>
    );
  } else {
    piece = (
      <g>
        {[128, 272].map((x) => (
          <g key={x}>
            {style === 0 ? (
              gem(x, 200, 44, 0)
            ) : (
              <>
                <path d={`M${x} 150 C ${x} 80, ${x + 42} 82, ${x + 36} 130`} fill="none" stroke={m} strokeWidth="6" strokeLinecap="round" />
                {gem(x, 152, 13, 0)}
                <path d={`M${x} 165 V ${style === 1 ? 222 : 205}`} stroke={m} strokeWidth="5" />
                {style === 1 ? gem(x, 265, 33, 1) : gem(x, 240, 36, 0)}
              </>
            )}
          </g>
        ))}
      </g>
    );
  }

  const [bg1, bg2] = TONES[category];
  const zoom = view === 1 ? "translate(200 215) scale(1.55) translate(-200 -215)" : view === 2 ? "rotate(9 200 200) translate(30 30) scale(.85)" : undefined;

  return (
    <svg viewBox="0 0 400 400" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label ?? `${metal} ${stone} ${category}`}>
      <defs>
        <radialGradient id={`b${id}`} cx="35%" cy="30%" r="90%">
          <stop offset="0" stopColor={view === 2 ? "#2f4a41" : bg1} />
          <stop offset="1" stopColor={view === 2 ? "#122720" : bg2} />
        </radialGradient>
        <linearGradient id={`m${id}`} x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
          {[0, 0.25, 0.5, 0.75, 1].map((o, i) => (
            <stop key={o} offset={o} stopColor={METAL[metal][[2, 0, 1, 0, 2][i]]} />
          ))}
        </linearGradient>
        <radialGradient id={`p${id}`} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor={STONE.Pearl[0]} />
          <stop offset=".55" stopColor={STONE.Pearl[1]} />
          <stop offset="1" stopColor={STONE.Pearl[2]} />
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill={`url(#b${id})`} />
      <g transform={zoom}>{piece}</g>
    </svg>
  );
}

export function ProductArt({ product, metal, view, className }: { product: Product; metal?: Metal; view?: number; className?: string }) {
  return (
    <Art
      category={product.category}
      stone={product.stone}
      style={product.style}
      metal={metal ?? product.metals[0]}
      view={view}
      className={className}
      label={product.name}
    />
  );
}
