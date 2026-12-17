export type GearCategory = "Camera" | "Audio" | "Drone & Motion" | "Carry & Travel" | "Post-Production";

export type GearItem = {
  id: string;
  name: string;
  category: GearCategory;
  spec: string;
  weightGrams: number;
  why: string;
  essential?: boolean;
};

export const gearPage = {
  metadata: {
    title: "Gear & Travel Kit",
    description: "Every camera, lens, microphone and travel essential inside Aria Noor's 35L backpack.",
  },
  hero: {
    eyebrow: "In the 35L Pack",
    title: "Everything I carry across 63 countries.",
    description:
      "No sponsored fluff—just the cameras, audio tools and travel workhorses that survived deserts, monsoons and 14-hour flights.",
    image: "/images/creator-kit.png",
    metaTag: "7.0 KG · ONE-BAG RULE",
    stats: [
      { label: "Total pieces", value: "12" },
      { label: "Core essentials", value: "5.2kg" },
      { label: "Pack volume", value: "35L" },
    ],
  },
  bannerEyebrow: "Carry-on Discipline",
  searchPlaceholder: "Search gear…",
  emptyState: {
    title: "No gear matches that search",
    description: "Try resetting your category or search query.",
    actionLabel: "Reset filters",
  },
} as const;

export const gearCategories = [
  "All",
  "Camera",
  "Audio",
  "Drone & Motion",
  "Carry & Travel",
  "Post-Production",
] as const;

export const TARGET_CARRYON_GRAMS = 7000;

export const gearItems: readonly GearItem[] = [
  {
    id: "body-a",
    name: "Full-Frame Cinema Hybrid",
    category: "Camera",
    spec: "4K 120p 10-bit · IBIS",
    weightGrams: 715,
    why: "Reliable autofocus in sandstorms, sub-zero Iceland wind and dark Kyoto lanes.",
    essential: true,
  },
  {
    id: "lens-zoom",
    name: "24–70mm f/2.8 GM II",
    category: "Camera",
    spec: "All-in-one focal workhorse",
    weightGrams: 695,
    why: "Handles 90% of landscapes, portraits and run-and-gun street sequences.",
    essential: true,
  },
  {
    id: "lens-prime",
    name: "35mm f/1.4 Prime",
    category: "Camera",
    spec: "Low-light storytelling",
    weightGrams: 524,
    why: "Brings intimate cinema depth for night markets and dinner table conversations.",
  },
  {
    id: "mic-lav",
    name: "Dual-Channel Wireless Lav",
    category: "Audio",
    spec: "32-bit float internal backup",
    weightGrams: 112,
    why: "Half of cinematic video is sound. Never clips, even in unexpected wind.",
    essential: true,
  },
  {
    id: "mic-shotgun",
    name: "Compact On-Camera Shotgun",
    category: "Audio",
    spec: "Supercardioid + shock mount",
    weightGrams: 94,
    why: "Captures ambient footsteps, temple bells and ocean swell cleanly.",
  },
  {
    id: "drone-mini",
    name: "Sub-250g Folding Drone",
    category: "Drone & Motion",
    spec: "4K HDR · Vertical True-Shot",
    weightGrams: 249,
    why: "Fits in a jacket pocket and keeps regulatory friction low across borders.",
    essential: true,
  },
  {
    id: "gimbal",
    name: "Carbon Travel Gimbal",
    category: "Drone & Motion",
    spec: "3-axis · 12h battery",
    weightGrams: 790,
    why: "Smooth architectural push-ins when a shot asks for float.",
  },
  {
    id: "tripod",
    name: "Ultralight Carbon Tripod",
    category: "Drone & Motion",
    spec: "Packs to 39cm · Ball head",
    weightGrams: 980,
    why: "Essential for Sahara Milky Way timelapses and solo self-shot intros.",
    essential: true,
  },
  {
    id: "pack",
    name: "35L Weatherproof Camera Pack",
    category: "Carry & Travel",
    spec: "Carry-on compliant · Side access",
    weightGrams: 1450,
    why: "One bag rule: if it doesn't fit inside this 35L shell, it stays home.",
    essential: true,
  },
  {
    id: "power",
    name: "27,000mAh 140W PD Bank",
    category: "Carry & Travel",
    spec: "Airline safe · Dual USB-C",
    weightGrams: 540,
    why: "Recharges laptop, drone and camera batteries on overnight sleeper trains.",
  },
  {
    id: "laptop",
    name: "14-inch Pro Workstation",
    category: "Post-Production",
    spec: "M-series · 2TB NVMe · XDR",
    weightGrams: 1550,
    why: "Color grades 10-bit Log footage smoothly in airport lounges without plugging in.",
    essential: true,
  },
  {
    id: "ssd",
    name: "Rugged 4TB NVMe SSD (×2)",
    category: "Post-Production",
    spec: "IP67 · 2,000 MB/s mirrored",
    weightGrams: 180,
    why: "Every shoot gets backed up to two physical drives before going to sleep.",
    essential: true,
  },
];
