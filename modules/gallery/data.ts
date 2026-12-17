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
};

export const galleryCategories = ["All", "Travel", "Fashion", "Editorial", "Behind the Scenes"] as const;

export const galleryItems: readonly GalleryItem[] = [
  { id: "g1", caption: "Golden hour on Erg Chebbi", location: "Morocco", category: "Travel", exif: "35mm · f/2.0 · ISO 100", width: 800, height: 1100, seed: "g-dunes", variant: "landscape" },
  { id: "g2", caption: "Lantern alley", location: "Kyoto, Japan", category: "Editorial", exif: "50mm · f/1.4 · ISO 800", width: 800, height: 800, seed: "g-lantern", variant: "orbit" },
  { id: "g3", caption: "Basalt and black sand", location: "Vík, Iceland", category: "Travel", exif: "24mm · f/4.0 · ISO 200", width: 800, height: 600, seed: "g-basalt", variant: "landscape" },
  { id: "g4", caption: "Blue domes at dawn", location: "Santorini, Greece", category: "Fashion", exif: "35mm · f/2.8 · ISO 160", width: 800, height: 1000, seed: "g-domes", variant: "fashion" },
  { id: "g5", caption: "Tea garden mist", location: "Sylhet, Bangladesh", category: "Travel", exif: "70mm · f/2.8 · ISO 320", width: 800, height: 900, seed: "g-tea", variant: "abstract" },
  { id: "g6", caption: "Wind on the pampa", location: "Patagonia, Chile", category: "Travel", exif: "24mm · f/5.6 · ISO 100", width: 800, height: 650, seed: "g-pampa", variant: "landscape" },
  { id: "g7", caption: "Between flights", location: "Istanbul, Türkiye", category: "Behind the Scenes", exif: "35mm · f/1.8 · ISO 640", width: 800, height: 1000, seed: "g-transit", variant: "portrait" },
  { id: "g8", caption: "Night market glow", location: "Taipei, Taiwan", category: "Editorial", exif: "50mm · f/1.4 · ISO 1250", width: 800, height: 700, seed: "g-market", variant: "abstract" },
  { id: "g9", caption: "Salt flats mirror", location: "Uyuni, Bolivia", category: "Fashion", exif: "24mm · f/4.0 · ISO 100", width: 800, height: 600, seed: "g-salt", variant: "fashion" },
  { id: "g10", caption: "Studio portrait", location: "Dhaka, Bangladesh", category: "Fashion", exif: "85mm · f/1.4 · ISO 100", width: 800, height: 1100, seed: "g-studio", variant: "portrait" },
  { id: "g11", caption: "Aurora chase", location: "Tromsø, Norway", category: "Behind the Scenes", exif: "14mm · f/1.8 · ISO 3200", width: 800, height: 800, seed: "g-aurora", variant: "orbit" },
  { id: "g12", caption: "Monsoon terrace", location: "Cherrapunji, India", category: "Editorial", exif: "35mm · f/2.8 · ISO 400", width: 800, height: 950, seed: "g-monsoon", variant: "abstract" },
];
