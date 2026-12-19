export const site = {
  name: "Aria Noor",
  handle: "@arianoor",
  initials: "AN",
  tagline: "Storyteller. Wanderer. Creator.",
  description:
    "Aria Noor is a travel storyteller, editorial model and creator with 5M+ followers. Cinematic films, lookbooks, field journals and collaborations from 63 countries.",
  keywords: ["travel creator", "influencer", "vlogger", "travel films", "brand collaborations"],
  url: "https://arianoor.example",
  email: "hello@arianoor.example",
  location: "Dhaka · Everywhere",
  year: 2026,
  portraitSeed: "aria-portrait",
  portraitImage: "/images/portrait-studio.jpg",
  heroImage: "/images/hero-editorial.jpg",
  themeColors: {
    light: "#fbf6f1",
    dark: "#0b0710",
  },
  manifestColors: {
    background: "#0b0710",
    theme: "#ff5a3c",
  },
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
  { id: "youtube", label: "YouTube", href: "https://youtube.com/@arianoor", followers: 2_400_000 },
  { id: "facebook", label: "Facebook", href: "https://facebook.com/arianoor", followers: 1_300_000 },
  { id: "instagram", label: "Instagram", href: "https://instagram.com/arianoor", followers: 860_000 },
  { id: "tiktok", label: "TikTok", href: "https://tiktok.com/@arianoor", followers: 540_000 },
] as const;

export const headlineStats = [
  { label: "Total followers", value: 5.1, suffix: "M", decimals: 1 },
  { label: "Countries explored", value: 63, suffix: "" },
  { label: "Films published", value: 412, suffix: "+" },
  { label: "Monthly views", value: 18, suffix: "M" },
] as const;

export const navbarContent = {
  searchLabel: "Search",
  shortcut: "⌘K",
  ctaLabel: "Let's talk",
  ctaHref: "/contact",
} as const;

export const footerContent = {
  heading: "Get postcards from",
  highlight: "the road.",
  description: "One monthly letter: new films, field notes and a few places nobody told you about.",
  exploreHeading: "Explore",
  followHeading: "Follow",
  copyrightSuffix: "All journeys reserved.",
  backToTopLabel: "Back to top",
} as const;

export const newsletterContent = {
  placeholder: "you@email.com",
  ariaLabel: "Email address",
  ctaLabel: "Join",
  successTitle: "You're on the list!",
  successPrefix: "Postcards will land at",
} as const;

export const systemPagesContent = {
  notFound: {
    code: "404",
    title: "You've wandered off the map.",
    description: "That page doesn't exist, but plenty of other places do.",
    primaryCta: { label: "Back home", href: "/" },
    secondaryCta: { label: "Explore journeys", href: "/travel" },
  },
  error: {
    title: "Turbulence ahead.",
    description: "Something went wrong. Let's try that again.",
    retryLabel: "Try again",
  },
} as const;
