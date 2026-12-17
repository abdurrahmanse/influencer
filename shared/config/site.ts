export const site = {
  name: "Aria Noor",
  handle: "@arianoor",
  tagline: "Storyteller. Wanderer. Creator.",
  description:
    "Aria Noor is a travel storyteller, editorial model and creator with 5M+ followers. Cinematic films, lookbooks, field journals and collaborations from 63 countries.",
  url: "https://arianoor.example",
  email: "hello@arianoor.example",
  location: "Dhaka · Everywhere",
  year: 2026,
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/videos", label: "Films" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/travel", label: "Journeys" },
  { href: "/blog", label: "Journal" },
  { href: "/gallery", label: "Gallery" },
  { href: "/gear", label: "Gear" },
  { href: "/collab", label: "Collab" },
  { href: "/links", label: "Links" },
  { href: "/contact", label: "Contact" },
] as const;

export const topNavLinks = [
  { href: "/about", label: "About" },
  { href: "/videos", label: "Films" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/travel", label: "Journeys" },
  { href: "/blog", label: "Journal" },
  { href: "/gallery", label: "Gallery" },
  { href: "/collab", label: "Collab" },
] as const;

export const socials = [
  { id: "youtube", label: "YouTube", href: "https://youtube.com", followers: 2_400_000 },
  { id: "facebook", label: "Facebook", href: "https://facebook.com", followers: 1_300_000 },
  { id: "instagram", label: "Instagram", href: "https://instagram.com", followers: 860_000 },
  { id: "tiktok", label: "TikTok", href: "https://tiktok.com", followers: 540_000 },
] as const;

export const headlineStats = [
  { label: "Total followers", value: 5.1, suffix: "M", decimals: 1 },
  { label: "Countries explored", value: 63, suffix: "" },
  { label: "Films published", value: 412, suffix: "+" },
  { label: "Monthly views", value: 18, suffix: "M" },
] as const;
