import type { ArtVariant } from "@/shared/lib/art";

export type VideoCategory = "Travel" | "Vlog" | "Food" | "Culture" | "Guide";

export type Video = {
  slug: string;
  title: string;
  category: VideoCategory;
  platform: "youtube" | "facebook";
  duration: string;
  views: number;
  date: string;
  description: string;
  art: { seed: string; variant: ArtVariant };
  image?: string;
  featured?: boolean;
};

export const videosPage = {
  metadata: {
    title: "Films",
    description: "Cinematic travel films, vlogs, food stories and filmmaking guides.",
  },
  hero: {
    eyebrow: "Films",
    title: "Every frame, a small adventure.",
    description: "Over 400 films across YouTube and Facebook. Filter by mood, press play, get lost.",
    image: "/images/kyoto-night.png",
    metaTag: "4K · 60FPS ARCHIVE",
    stats: [
      { label: "Total films", value: "412+" },
      { label: "Monthly views", value: "18M" },
      { label: "Avg retention", value: "62%" },
    ],
  },
  searchPlaceholder: "Search films…",
  emptyState: {
    title: "No matching films",
    description: "Try clearing your search query or switching to another category.",
    actionLabel: "Reset filters",
  },
} as const;

export const videoCategories = ["All", "Travel", "Vlog", "Food", "Culture", "Guide"] as const;

export const videoPlatforms = [
  { value: "all", label: "All" },
  { value: "youtube", label: "YouTube" },
  { value: "facebook", label: "Facebook" },
] as const;

export const defaultVideoChapters = [
  { label: "00:00 Intro", progress: 4 },
  { label: "04:15 Arrival", progress: 28 },
  { label: "11:40 Golden Hour", progress: 64 },
  { label: "18:20 Epilogue", progress: 88 },
] as const;

export const videos: readonly Video[] = [
  {
    slug: "24-hours-in-the-sahara",
    title: "24 Hours Alone in the Sahara",
    category: "Travel",
    platform: "youtube",
    duration: "21:08",
    views: 4_820_000,
    date: "2026-09-12",
    description: "One camel, one tent and a sky that rewrote my idea of silence.",
    art: { seed: "sahara", variant: "landscape" },
    image: "/images/sahara-dunes.png",
    featured: true,
  },
  {
    slug: "kyoto-after-midnight",
    title: "Kyoto After Midnight",
    category: "Culture",
    platform: "youtube",
    duration: "14:32",
    views: 2_310_000,
    date: "2026-07-30",
    description: "Lantern alleys, tea masters and the city nobody films.",
    art: { seed: "kyoto", variant: "orbit" },
    image: "/images/kyoto-night.png",
    featured: true,
  },
  {
    slug: "street-food-of-old-dhaka",
    title: "Street Food of Old Dhaka",
    category: "Food",
    platform: "facebook",
    duration: "17:45",
    views: 3_140_000,
    date: "2026-06-18",
    description: "Bakarkhani at dawn, kacchi at noon, falooda till late.",
    art: { seed: "dhaka", variant: "abstract" },
    image: "/images/dhaka-food.png",
    featured: true,
  },
  {
    slug: "iceland-ring-road-in-7-days",
    title: "Iceland Ring Road in 7 Days",
    category: "Travel",
    platform: "youtube",
    duration: "26:10",
    views: 5_960_000,
    date: "2026-05-04",
    description: "Waterfalls, black beaches and a campervan with no heating.",
    art: { seed: "iceland", variant: "landscape" },
    image: "/images/iceland-road.png",
    featured: true,
  },
  {
    slug: "how-i-film-cinematic-travel",
    title: "How I Film Cinematic Travel",
    category: "Guide",
    platform: "youtube",
    duration: "19:27",
    views: 1_740_000,
    date: "2026-03-22",
    description: "My full kit, settings and editing workflow, no gatekeeping.",
    art: { seed: "gear", variant: "orbit" },
    image: "/images/creator-kit.png",
  },
  {
    slug: "a-week-in-my-life-on-the-road",
    title: "A Week in My Life on the Road",
    category: "Vlog",
    platform: "youtube",
    duration: "12:51",
    views: 1_190_000,
    date: "2026-02-09",
    description: "Airports, chaos, small wins and a very bad hotel breakfast.",
    art: { seed: "road", variant: "portrait" },
    image: "/images/hero-editorial.png",
  },
  {
    slug: "santorini-without-the-crowds",
    title: "Santorini Without the Crowds",
    category: "Travel",
    platform: "facebook",
    duration: "11:03",
    views: 2_050_000,
    date: "2026-01-14",
    description: "Sunrise terraces and the quiet side of the postcard island.",
    art: { seed: "santorini", variant: "landscape" },
    image: "/images/santorini-dawn.png",
  },
  {
    slug: "monsoon-in-sylhet",
    title: "Monsoon in Sylhet",
    category: "Culture",
    platform: "youtube",
    duration: "15:36",
    views: 980_000,
    date: "2025-11-02",
    description: "Tea gardens, living root bridges and rain that never stops.",
    art: { seed: "sylhet", variant: "abstract" },
    image: "/images/patagonia-peaks.png",
  },
];

export const getVideo = (slug: string) => videos.find((v) => v.slug === slug);
