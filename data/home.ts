export const heroContent = {
  mastheadTag: "VOL. VI · CREATOR PORTFOLIO",
  statusBadge: "Now exploring · Patagonia, Chile",
  headline: "Stories from the edge of the map.",
  introPrefix: "I'm",
  typingSequence: [
    "film cinematic journeys",
    2200,
    "style editorial lookbooks",
    2200,
    "write field journals",
    2200,
    "chase golden hours",
    2200,
  ] as const,
  introSuffix: "across 63 countries, with 5 million people along for the ride.",
  primaryCta: { label: "Watch the films", href: "/videos" },
  secondaryCta: { label: "Explore lookbook", href: "/lookbook" },
  featuredImage: "/images/hero-editorial.jpg",
  featuredCaption: "Erg Chebbi · Sahara Campaign",
  stampText: "5.1M COMMUNITY · 63 COUNTRIES · ",
  recBadge: "REC · 4K 60FPS",
  latestFilmChip: {
    eyebrow: "Latest Premiere",
    title: "24 Hours in the Sahara",
    href: "/videos",
    image: "/images/sahara-dunes.jpg",
  },
} as const;

export const marqueeWords = [
  "Travel Films",
  "Editorial Fashion",
  "Field Journals",
  "Golden Hours",
  "Street Food",
  "Hidden Places",
  "Cinematic Vlogs",
  "Slow Travel",
] as const;

export const brands = [
  "Aerolux",
  "Voyant Hotels",
  "Lumen Cameras",
  "Trailmark",
  "Solstice Optics",
  "Peak & Pine",
  "Nomad Gear",
  "Driftwood Co.",
] as const;

export const testimonials = [
  {
    id: "t1",
    quote:
      "Aria doesn't just promote a destination, she makes people feel it. Our bookings jumped 38% in the quarter after her series aired.",
    name: "Lena Hoffmann",
    role: "Head of Brand, Voyant Hotels",
    result: "+38% Bookings",
  },
  {
    id: "t2",
    quote:
      "The most professional creator we've partnered with. Cinematic craft, honest storytelling and zero drama on delivery.",
    name: "Marcus Webb",
    role: "Marketing Director, Lumen Cameras",
    result: "4.2M Campaign Views",
  },
  {
    id: "t3",
    quote:
      "Her audience trusts her, and it shows. The conversion on our trail gear campaign beat every benchmark we had.",
    name: "Priya Nair",
    role: "Partnerships Lead, Trailmark",
    result: "3.4× ROAS",
  },
  {
    id: "t4",
    quote: "Working with Aria felt like working with a film studio of one. We'd do it again tomorrow.",
    name: "Tomás Rivera",
    role: "Creative Producer, Aerolux",
    result: "68% Watch-Through",
  },
] as const;

export const socialHighlights = [
  {
    platform: "youtube" as const,
    tag: "Sunday Premiere",
    title: "24 Hours Alone in the Sahara hit 4.8M views",
    metric: "4.8M views · 198K likes",
    href: "/videos",
    image: "/images/sahara-dunes.jpg",
  },
  {
    platform: "instagram" as const,
    tag: "Editorial Reel",
    title: "Behind the scenes of Desert Couture in Erg Chebbi",
    metric: "840K plays · 64K saves",
    href: "/lookbook",
    image: "/images/lookbook-couture.jpg",
  },
  {
    platform: "facebook" as const,
    tag: "Food Series",
    title: "Street Food of Old Dhaka crossed 110K shares",
    metric: "3.1M views · 110K shares",
    href: "/videos",
    image: "/images/dhaka-food.jpg",
  },
  {
    platform: "tiktok" as const,
    tag: "Gear Breakdown",
    title: "How everything fits in one 35L backpack",
    metric: "1.9M views · 42K bookmarks",
    href: "/gear",
    image: "/images/creator-kit.jpg",
  },
] as const;

export const homeSections = {
  featuredFilms: {
    eyebrow: "Cinema Stage",
    title: "Watch where the road took me",
    description: "Long-form journeys shot on location, from desert nights to neon cities.",
    ctaLabel: "All films",
    ctaHref: "/videos",
  },
  lookbookPreview: {
    eyebrow: "Fashion & Modeling",
    title: "Editorial silhouettes on location",
    description:
      "Six seasons of travel-inspired styling, campaign photography and curated wardrobe capsules.",
    ctaLabel: "Explore lookbook",
    ctaHref: "/lookbook",
  },
  travelShowcase: {
    eyebrow: "Journeys",
    titlePrefix: "Six chapters. One restless",
    titleHighlight: "compass.",
    scrollHint: "Scroll or pick a chapter",
    ctaLabel: "Open the atlas",
    ctaHref: "/travel",
  },
  blogPreview: {
    eyebrow: "The journal",
    title: "Field notes & honest stories",
    description: "Hover any headline to preview the dispatch—long reads on travel, gear and creator craft.",
    ctaLabel: "All stories",
    ctaHref: "/blog",
  },
  socialBento: {
    eyebrow: "Creator Pulse",
    title: "Live across four channels",
    description: "Daily behind-the-scenes dispatches, vertical reels and Sunday long-form premieres.",
    ctaLabel: "Open Link Hub",
    ctaHref: "/links",
  },
  brandsMarquee: {
    eyebrow: "Collaborated with",
  },
  testimonials: {
    eyebrow: "Kind words",
    title: "Trusted by brands that care about craft",
  },
  ctaBanner: {
    eyebrow: "2027 Commissions Open",
    titlePrefix: "Let's make something",
    titleHighlight: "unforgettable.",
    description: "Brand partnerships, speaking, productions and travel campaigns. Open for 2027 bookings.",
    backgroundImage: "/images/sahara-dunes.jpg",
    stampText: "WORLDWIDE PRODUCTIONS · 2027 · ",
    primaryCta: { label: "View media kit", href: "/collab" },
    secondaryCta: { label: "Say hello", href: "/contact" },
  },
} as const;
