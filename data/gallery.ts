import type { ArtVariant } from "@/shared/lib/art";

export type GalleryCategory = "Travel" | "Fashion" | "Editorial" | "Behind the Scenes";

export type GalleryItem = {
  id: string;
  caption: string;
  location: string;
  category: GalleryCategory;
  exif: string;
  /** Intrinsic art size controls the masonry rhythm. */
  width: number;
  height: number;
  seed: string;
  variant: ArtVariant;
  image?: string;
};

export const galleryPage = {
  metadata: {
    title: "Gallery",
    description: "A curated wall of frames from sixty-three countries.",
  },
  hero: {
    eyebrow: "Gallery",
    title: "Frames I couldn't leave behind.",
    description: "A curated wall from the road. Tap any frame to open it full-screen.",
    image: "/images/iceland-road.jpg",
    metaTag: "35MM · CONTACT SHEET",
  },
} as const;

export const galleryCategories = ["All", "Travel", "Fashion", "Editorial", "Behind the Scenes"] as const;

export const galleryItems: readonly GalleryItem[] = [
  {
    id: "g1",
    caption: "Golden hour on Erg Chebbi",
    location: "Morocco",
    category: "Travel",
    exif: "35mm · f/2.0 · ISO 100",
    width: 800,
    height: 1100,
    seed: "g-dunes",
    variant: "landscape",
    image: "/images/sahara-dunes.jpg",
  },
  {
    id: "g2",
    caption: "Lantern alley",
    location: "Kyoto, Japan",
    category: "Editorial",
    exif: "50mm · f/1.4 · ISO 800",
    width: 800,
    height: 800,
    seed: "g-lantern",
    variant: "orbit",
    image: "/images/kyoto-night.jpg",
  },
  {
    id: "g3",
    caption: "Basalt and black sand",
    location: "Vík, Iceland",
    category: "Travel",
    exif: "24mm · f/4.0 · ISO 200",
    width: 800,
    height: 600,
    seed: "g-basalt",
    variant: "landscape",
    image: "/images/iceland-road.jpg",
  },
  {
    id: "g4",
    caption: "Blue domes at dawn",
    location: "Santorini, Greece",
    category: "Fashion",
    exif: "35mm · f/2.8 · ISO 160",
    width: 800,
    height: 1000,
    seed: "g-domes",
    variant: "fashion",
    image: "/images/santorini-dawn.jpg",
  },
  {
    id: "g5",
    caption: "Twilight spice stalls",
    location: "Old Dhaka, Bangladesh",
    category: "Travel",
    exif: "70mm · f/2.8 · ISO 320",
    width: 800,
    height: 900,
    seed: "g-tea",
    variant: "abstract",
    image: "/images/dhaka-food.jpg",
  },
  {
    id: "g6",
    caption: "Wind on the pampa",
    location: "Patagonia, Chile",
    category: "Travel",
    exif: "24mm · f/5.6 · ISO 100",
    width: 800,
    height: 650,
    seed: "g-pampa",
    variant: "landscape",
    image: "/images/patagonia-peaks.jpg",
  },
  {
    id: "g7",
    caption: "Between flights",
    location: "Erg Chebbi, Morocco",
    category: "Behind the Scenes",
    exif: "35mm · f/1.8 · ISO 640",
    width: 800,
    height: 1000,
    seed: "g-transit",
    variant: "portrait",
    image: "/images/hero-editorial.jpg",
  },
  {
    id: "g8",
    caption: "Mediterranean golden rim",
    location: "Aegean Coast",
    category: "Fashion",
    exif: "50mm · f/1.4 · ISO 125",
    width: 800,
    height: 1050,
    seed: "g-market",
    variant: "fashion",
    image: "/images/lookbook-couture.jpg",
  },
  {
    id: "g9",
    caption: "One-bag flatlay",
    location: "In Transit",
    category: "Behind the Scenes",
    exif: "24mm · f/4.0 · ISO 100",
    width: 800,
    height: 600,
    seed: "g-salt",
    variant: "orbit",
    image: "/images/creator-kit.jpg",
  },
  {
    id: "g10",
    caption: "Studio portrait",
    location: "Dhaka, Bangladesh",
    category: "Fashion",
    exif: "85mm · f/1.4 · ISO 100",
    width: 800,
    height: 1100,
    seed: "g-studio",
    variant: "portrait",
    image: "/images/portrait-studio.jpg",
  },
  {
    id: "g11",
    caption: "Aurora chase",
    location: "Tromsø, Norway",
    category: "Behind the Scenes",
    exif: "14mm · f/1.8 · ISO 3200",
    width: 800,
    height: 800,
    seed: "g-aurora",
    variant: "orbit",
    image: "/images/iceland-road.jpg",
  },
  {
    id: "g12",
    caption: "Monsoon twilight",
    location: "Sylhet, Bangladesh",
    category: "Editorial",
    exif: "35mm · f/2.8 · ISO 400",
    width: 800,
    height: 950,
    seed: "g-monsoon",
    variant: "abstract",
    image: "/images/patagonia-peaks.jpg",
  },
];
