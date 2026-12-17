/**
 * Deterministic generative artwork.
 * The portfolio ships without binary photo assets: every cover, poster and
 * gallery frame is rendered from a seed into an SVG data-URI, so the site is
 * self-contained, instant to load and trivially swappable for real photos.
 */

export type ArtVariant = "landscape" | "abstract" | "portrait" | "orbit" | "fashion";

export type ArtOptions = {
  seed: string;
  width?: number;
  height?: number;
  variant?: ArtVariant;
};

const PALETTES: ReadonlyArray<readonly [string, string, string, string]> = [
  ["#1b0b2e", "#ff5a3c", "#ff9f1c", "#8b5cf6"],
  ["#06142b", "#14b8a6", "#38bdf8", "#f0abfc"],
  ["#240b17", "#fb7185", "#fbbf24", "#a78bfa"],
  ["#0a1f1c", "#34d399", "#facc15", "#22d3ee"],
  ["#1a0f2e", "#c084fc", "#f472b6", "#fdba74"],
  ["#10151f", "#60a5fa", "#fda4af", "#fde68a"],
  ["#1d0a0a", "#ef4444", "#f97316", "#fcd34d"],
  ["#071a26", "#2dd4bf", "#a3e635", "#fb923c"],
];

export function hashString(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createRng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function paletteFor(seed: string) {
  return PALETTES[hashString(seed) % PALETTES.length];
}

function mountain(
  rng: () => number,
  width: number,
  baseY: number,
  amp: number,
  color: string,
  opacity: number,
) {
  const steps = 9;
  let d = `M0 ${baseY + amp * 2}`;
  for (let i = 0; i <= steps; i++) {
    const x = (width / steps) * i;
    const y = baseY - rng() * amp;
    d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  d += ` L${width} ${baseY + amp * 2} Z`;
  return `<path d="${d}" fill="${color}" fill-opacity="${opacity}" stroke-linejoin="round"/>`;
}

export function artSvg({
  seed,
  width = 800,
  height = 1000,
  variant = "abstract",
}: ArtOptions) {
  const rng = createRng(hashString(seed));
  const [bg, c1, c2, c3] = paletteFor(seed);
  const id = `a${hashString(seed + variant).toString(36)}`;

  let shapes = "";

  if (variant === "landscape") {
    const sunX = width * (0.25 + rng() * 0.5);
    const sunY = height * (0.32 + rng() * 0.12);
    const sunR = Math.min(width, height) * (0.16 + rng() * 0.08);
    shapes += `<circle cx="${sunX}" cy="${sunY}" r="${sunR * 2.4}" fill="${c2}" fill-opacity=".25" filter="url(#${id}b)"/>`;
    shapes += `<circle cx="${sunX}" cy="${sunY}" r="${sunR}" fill="url(#${id}s)"/>`;
    shapes += mountain(rng, width, height * 0.62, height * 0.16, c3, 0.55);
    shapes += mountain(rng, width, height * 0.72, height * 0.14, c1, 0.7);
    shapes += mountain(rng, width, height * 0.84, height * 0.1, bg, 0.92);
    shapes += mountain(rng, width, height * 0.95, height * 0.06, bg, 1);
  } else if (variant === "orbit") {
    const cx = width / 2;
    const cy = height / 2;
    for (let i = 0; i < 6; i++) {
      const r = (Math.min(width, height) / 2.4) * (0.35 + i * 0.16);
      shapes += `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * (0.4 + rng() * 0.3)}" fill="none" stroke="${[c1, c2, c3][i % 3]}" stroke-opacity="${0.55 - i * 0.05}" stroke-width="${1.5 + rng() * 2}" transform="rotate(${(rng() * 80 - 40).toFixed(1)} ${cx} ${cy})"/>`;
    }
    shapes += `<circle cx="${cx}" cy="${cy}" r="${Math.min(width, height) * 0.14}" fill="url(#${id}s)"/>`;
  } else if (variant === "portrait") {
    const cx = width / 2;
    shapes += `<ellipse cx="${cx}" cy="${height * 0.9}" rx="${width * 0.55}" ry="${height * 0.32}" fill="${c1}" fill-opacity=".85"/>`;
    shapes += `<circle cx="${cx}" cy="${height * 0.4}" r="${width * 0.21}" fill="${c2}" fill-opacity=".9"/>`;
    shapes += `<circle cx="${cx}" cy="${height * 0.38}" r="${width * 0.6}" fill="none" stroke="${c3}" stroke-opacity=".35" stroke-width="2"/>`;
    shapes += `<circle cx="${cx}" cy="${height * 0.38}" r="${width * 0.42}" fill="none" stroke="${c2}" stroke-opacity=".3" stroke-width="1.5"/>`;
  } else if (variant === "fashion") {
    const cx = width * (0.4 + rng() * 0.2);
    shapes += `<polygon points="${cx},0 ${width * 0.95},${height} ${width * 0.05},${height}" fill="${c2}" fill-opacity=".22" filter="url(#${id}b)"/>`;
    shapes += `<path d="M0 ${height * 0.72} Q${width * 0.45} ${height * 0.45} ${width} ${height * 0.68} L${width} ${height} L0 ${height} Z" fill="${c1}" fill-opacity=".75"/>`;
    shapes += `<path d="M0 ${height * 0.85} Q${width * 0.55} ${height * 0.58} ${width} ${height * 0.82} L${width} ${height} L0 ${height} Z" fill="${bg}" fill-opacity=".88"/>`;
    shapes += `<circle cx="${cx}" cy="${height * 0.34}" r="${Math.min(width, height) * 0.19}" fill="url(#${id}s)" opacity=".92"/>`;
    shapes += `<ellipse cx="${cx}" cy="${height * 0.36}" rx="${width * 0.38}" ry="${height * 0.24}" fill="none" stroke="${c3}" stroke-opacity=".45" stroke-width="2" transform="rotate(-14 ${cx} ${height * 0.36})"/>`;
  } else {
    for (let i = 0; i < 5; i++) {
      const x = rng() * width;
      const y = rng() * height;
      const r = Math.min(width, height) * (0.2 + rng() * 0.35);
      shapes += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="${[c1, c2, c3][i % 3]}" fill-opacity="${(0.45 + rng() * 0.3).toFixed(2)}" filter="url(#${id}b)"/>`;
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="${id}g" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="${c1}" stop-opacity=".35"/></linearGradient>
<radialGradient id="${id}s"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".45" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></radialGradient>
<filter id="${id}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${Math.round(Math.min(width, height) / 9)}"/></filter>
<filter id="${id}n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${hashString(seed) % 97}"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 0"/></filter>
</defs>
<rect width="100%" height="100%" fill="url(#${id}g)"/>
${shapes}
<rect width="100%" height="100%" filter="url(#${id}n)" opacity=".18"/>
</svg>`;
}

export function artDataUri(options: ArtOptions) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(artSvg(options))}`;
}
