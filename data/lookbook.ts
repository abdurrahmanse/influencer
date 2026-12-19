import type { ArtVariant } from "@/shared/lib/art";

export type LookSeason = "Autumn / Winter" | "Spring / Summer" | "Resort" | "Heritage";

export type OutfitPiece = {
  slot: string;
  item: string;
  brand: string;
};

export type LookbookItem = {
  id: string;
  title: string;
  season: LookSeason;
  location: string;
  client: string;
  photographer: string;
  year: number;
  notes: string;
  palette: readonly [string, string, string];
  pieces: readonly OutfitPiece[];
  art: { seed: string; variant: ArtVariant };
  image?: string;
  featured?: boolean;
};

export const lookbookPage = {
  metadata: {
    title: "Lookbook",
    description: "Editorial fashion shoots, campaign styling and outfit breakdowns from around the world.",
  },
  hero: {
    eyebrow: "Fashion & Modeling",
    title: "Dressed for the horizon, styled for the frame.",
    description:
      "Editorial campaigns, travel-ready silhouettes and piece-by-piece outfit credits from six seasons on the road.",
    image: "/images/lookbook-couture.jpg",
    metaTag: "ISSUE 06 · 2026",
    cta: { label: "Book an editorial campaign", href: "/collab" },
  },
} as const;

export const lookSeasons = ["All", "Autumn / Winter", "Spring / Summer", "Resort", "Heritage"] as const;

export const looks: readonly LookbookItem[] = [
  {
    id: "look-desert-couture",
    title: "Desert Couture",
    season: "Autumn / Winter",
    location: "Erg Chebbi, Morocco",
    client: "Aerolux Editorial",
    photographer: "Samiul Haque",
    year: 2026,
    notes:
      "Sun-bleached terracotta silk layered over structured linen to catch high-desert wind without losing silhouette.",
    palette: ["#ff5a3c", "#f59e0b", "#2a1215"],
    pieces: [
      { slot: "Coat", item: "Draped Raw-Silk Trench", brand: "Maison Sol" },
      { slot: "Base", item: "Ribbed Merino Bodysuit", brand: "Knit & Loom" },
      { slot: "Eyewear", item: "Acetate Shield Frames", brand: "Solstice Optics" },
      { slot: "Footwear", item: "Suede Desert Boots", brand: "Vero Atelier" },
    ],
    art: { seed: "look-sahara", variant: "fashion" },
    image: "/images/hero-editorial.jpg",
    featured: true,
  },
  {
    id: "look-midnight-kyoto",
    title: "Midnight Kyoto",
    season: "Autumn / Winter",
    location: "Gion, Japan",
    client: "Voyant Nocturne",
    photographer: "Kenji Takahashi",
    year: 2026,
    notes:
      "Architectural obsidian tailoring paired with brushed wool textures built for wet lantern-lit cobblestones.",
    palette: ["#8b5cf6", "#ec4899", "#0e0817"],
    pieces: [
      { slot: "Outerwear", item: "Oversized Wool Blazer", brand: "Kuro Studio" },
      { slot: "Trousers", item: "Wide-Pleat Gabardine Pant", brand: "Kuro Studio" },
      { slot: "Bag", item: "Minimalist Crossbody", brand: "Nomad Gear" },
    ],
    art: { seed: "look-kyoto", variant: "fashion" },
    image: "/images/kyoto-night.jpg",
    featured: true,
  },
  {
    id: "look-aegean-linen",
    title: "Aegean Linen",
    season: "Resort",
    location: "Imerovigli, Greece",
    client: "Driftwood Resort",
    photographer: "Elena Conti",
    year: 2025,
    notes:
      "Breathable coastal monochrome with subtle gold hardware reflecting early-morning Mediterranean light.",
    palette: ["#38bdf8", "#fde68a", "#0c1b2e"],
    pieces: [
      { slot: "Dress", item: "Open-Back Linen Column", brand: "Driftwood Co." },
      { slot: "Jewelry", item: "Hammered Vermeil Cuffs", brand: "Aurelia" },
      { slot: "Sandals", item: "Braided Leather Slides", brand: "Vero Atelier" },
    ],
    art: { seed: "look-aegean", variant: "fashion" },
    image: "/images/lookbook-couture.jpg",
    featured: true,
  },
  {
    id: "look-dhaka-heritage",
    title: "Dhaka Heritage",
    season: "Heritage",
    location: "Old Dhaka, Bangladesh",
    client: "Jamdani Revival",
    photographer: "Rafiqul Islam",
    year: 2026,
    notes: "Hand-loomed muslin jamdani woven over six weeks, styled with contemporary minimalist tailoring.",
    palette: ["#e11d48", "#fbbf24", "#1d0a12"],
    pieces: [
      { slot: "Drapery", item: "Handloom Muslin Jamdani", brand: "Tangail Looms" },
      { slot: "Blouse", item: "High-Neck Raw Silk", brand: "Aarong Artisan" },
      { slot: "Earrings", item: "Filigree Silver Drops", brand: "Heritage Craft" },
    ],
    art: { seed: "look-dhaka", variant: "fashion" },
    image: "/images/portrait-studio.jpg",
  },
  {
    id: "look-alpine-noir",
    title: "Alpine Noir",
    season: "Autumn / Winter",
    location: "Tromsø, Norway",
    client: "Peak & Pine",
    photographer: "Freja Lind",
    year: 2025,
    notes: "Technical alpine shells styled for editorial silhouette even in sub-zero Arctic twilight.",
    palette: ["#14b8a6", "#6366f1", "#07141f"],
    pieces: [
      { slot: "Shell", item: "3-Layer Gore-Tex Parka", brand: "Peak & Pine" },
      { slot: "Midlayer", item: "Cashmere Funnel Knit", brand: "Nordic Knit" },
      { slot: "Boots", item: "Insulated Lug Sole", brand: "Trailmark" },
    ],
    art: { seed: "look-alpine", variant: "fashion" },
    image: "/images/iceland-road.jpg",
  },
  {
    id: "look-monsoon-silk",
    title: "Monsoon Silk",
    season: "Spring / Summer",
    location: "Sylhet, Bangladesh",
    client: "Botanica Journal",
    photographer: "Anika Chowdhury",
    year: 2025,
    notes: "Emerald and chartreuse organic silks echoing misty tea terraces after late-afternoon rain.",
    palette: ["#10b981", "#a3e635", "#05140e"],
    pieces: [
      { slot: "Shirt", item: "Relaxed Organza Overshirt", brand: "Sylhet Atelier" },
      { slot: "Skirt", item: "Bias-Cut Midi Skirt", brand: "Maison Sol" },
      { slot: "Accessory", item: "Woven Cane Tote", brand: "Bazaar Craft" },
    ],
    art: { seed: "look-sylhet", variant: "fashion" },
    image: "/images/santorini-dawn.jpg",
  },
];

export const getLook = (id: string) => looks.find((l) => l.id === id);
