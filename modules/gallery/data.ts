import type { ArtVariant } from "@/shared/lib/art";

export type GalleryItem = {
  id: string;
  caption: string;
  location: string;
  /** Intrinsic art size controls the masonry rhythm. */
  width: number;
  height: number;
  seed: string;
  variant: ArtVariant;
};

export const galleryItems: readonly GalleryItem[] = [
  { id: "g1", caption: "Golden hour on Erg Chebbi", location: "Morocco", width: 800, height: 1100, seed: "g-dunes", variant: "landscape" },
  { id: "g2", caption: "Lantern alley", location: "Kyoto, Japan", width: 800, height: 800, seed: "g-lantern", variant: "orbit" },
  { id: "g3", caption: "Basalt and black sand", location: "Vík, Iceland", width: 800, height: 600, seed: "g-basalt", variant: "landscape" },
  { id: "g4", caption: "Blue domes at dawn", location: "Santorini, Greece", width: 800, height: 1000, seed: "g-domes", variant: "landscape" },
  { id: "g5", caption: "Tea garden mist", location: "Sylhet, Bangladesh", width: 800, height: 900, seed: "g-tea", variant: "abstract" },
  { id: "g6", caption: "Wind on the pampa", location: "Patagonia, Chile", width: 800, height: 650, seed: "g-pampa", variant: "landscape" },
  { id: "g7", caption: "Between flights", location: "Istanbul, Türkiye", width: 800, height: 1000, seed: "g-transit", variant: "portrait" },
  { id: "g8", caption: "Night market glow", location: "Taipei, Taiwan", width: 800, height: 700, seed: "g-market", variant: "abstract" },
  { id: "g9", caption: "Salt flats mirror", location: "Uyuni, Bolivia", width: 800, height: 600, seed: "g-salt", variant: "landscape" },
  { id: "g10", caption: "Studio portrait", location: "Dhaka, Bangladesh", width: 800, height: 1100, seed: "g-studio", variant: "portrait" },
  { id: "g11", caption: "Aurora chase", location: "Tromsø, Norway", width: 800, height: 800, seed: "g-aurora", variant: "orbit" },
  { id: "g12", caption: "Monsoon terrace", location: "Cherrapunji, India", width: 800, height: 950, seed: "g-monsoon", variant: "abstract" },
];
