export type QuickLinkIcon = "play" | "sparkles" | "map" | "backpack" | "book" | "handshake" | "send";

export type QuickLinkItem = {
  href: string;
  label: string;
  sub: string;
  icon: QuickLinkIcon;
};

export const linksPage = {
  metadata: {
    title: "Links",
    description:
      "All official links, latest film, lookbook, gear kit and brand collaboration bookings for Aria Noor.",
  },
  bioSubtitle: "Travel filmmaker, editorial model & storyteller. New film every Sunday.",
  newReleaseBadge: "New Release",
  newsletterTitle: "Postcards from the road",
  newsletterDescription: "Join 140,000+ readers getting one monthly dispatch.",
} as const;

export const quickLinks: readonly QuickLinkItem[] = [
  { href: "/videos", label: "Watch Latest Films", sub: "412+ stories in 4K", icon: "play" },
  { href: "/lookbook", label: "Editorial Lookbook", sub: "6 fashion & travel capsules", icon: "sparkles" },
  { href: "/travel", label: "Interactive World Atlas", sub: "Itineraries from 63 countries", icon: "map" },
  { href: "/gear", label: "My 35L Filmmaking Kit", sub: "Cameras, mics & carry-on setup", icon: "backpack" },
  { href: "/blog", label: "Field Journal", sub: "Long-form essays & travel notes", icon: "book" },
  {
    href: "/collab",
    label: "Media Kit & Brand Collabs",
    sub: "5.1M reach · 2027 bookings open",
    icon: "handshake",
  },
  { href: "/contact", label: "Direct Booking Inquiry", sub: "Replies within 48 hours", icon: "send" },
];
