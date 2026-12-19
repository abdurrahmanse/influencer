export const collabPage = {
  metadata: {
    title: "Collab & Media Kit",
    description: "Audience insights, partnership packages and how we can work together.",
  },
  hero: {
    eyebrow: "Collaborate",
    title: "Reach people who actually watch to the end.",
    description:
      "Five million followers, an average 62% watch-through rate and an audience that books the trip.",
    image: "/images/hero-editorial.jpg",
    metaTag: "MEDIA KIT · 2026 / 2027",
    stats: [
      { label: "Watch-through", value: "62%" },
      { label: "Engagement", value: "8.4%" },
      { label: "Recall lift", value: "+41%" },
    ],
  },
  packagesSection: {
    eyebrow: "Packages",
    title: "Pick a format, make it yours",
    description: "Every collaboration is custom. These are starting points.",
  },
  processSection: {
    eyebrow: "How it works",
    title: "From first hello to launch day",
  },
  faqHeading: "Good to know",
  pitchHeading: "Pitch me your idea",
  pitchDescription: "Tell me about your brand and what you have in mind.",
} as const;

export const growth = [
  { month: "Jan", youtube: 1.7, facebook: 1.0, instagram: 0.55 },
  { month: "Mar", youtube: 1.85, facebook: 1.05, instagram: 0.62 },
  { month: "May", youtube: 2.0, facebook: 1.12, instagram: 0.7 },
  { month: "Jul", youtube: 2.15, facebook: 1.2, instagram: 0.77 },
  { month: "Sep", youtube: 2.3, facebook: 1.26, instagram: 0.83 },
  { month: "Nov", youtube: 2.4, facebook: 1.3, instagram: 0.86 },
] as const;

export const ageGroups = [
  { name: "18–24", value: 32 },
  { name: "25–34", value: 41 },
  { name: "35–44", value: 18 },
  { name: "45+", value: 9 },
] as const;

export const topCountries = [
  { country: "Bangladesh", share: 28 },
  { country: "India", share: 17 },
  { country: "United States", share: 14 },
  { country: "United Kingdom", share: 9 },
  { country: "UAE", share: 7 },
] as const;

export const campaignKpis = [
  {
    label: "Average Watch-Through Rate",
    value: 62,
    display: "62%",
    note: "Long-form 15–25 min YouTube episodes",
  },
  { label: "Returning Viewers", value: 74, display: "74%", note: "Repeat monthly community watch ratio" },
  {
    label: "Sponsored Brand Recall Lift",
    value: 41,
    display: "+41%",
    note: "Measured across 2025–2026 travel campaigns",
  },
  {
    label: "Average Engagement Rate",
    value: 84,
    display: "8.4%",
    note: "Likes, saves & comments per 100 views",
  },
] as const;

export const mediaKitContent = {
  triggerLabel: "Preview & Download Media Kit",
  badgePrefix: "Official Press & Media Kit",
  channelsHeading: "Audience Channels",
  demographicsHeading: "Core Demographics",
  demographics: [
    { label: "Primary age", value: "18–34 (73%)" },
    { label: "Avg. watch-through", value: "62%" },
  ],
  downloadFilename: "aria-noor-media-kit-2026.txt",
} as const;

export const packages = [
  {
    id: "spark",
    name: "Spark",
    price: "From $3,500",
    blurb: "A focused integration inside an existing film.",
    features: [
      "60–90s dedicated segment",
      "Link in description + pinned comment",
      "1 Instagram story set",
      "Usage rights: 30 days",
    ],
    highlighted: false,
  },
  {
    id: "journey",
    name: "Journey",
    price: "From $12,000",
    blurb: "A full dedicated film with cross-platform rollout.",
    features: [
      "8–15 min dedicated film",
      "3 short-form cuts",
      "Blog feature + newsletter slot",
      "Usage rights: 6 months",
      "Performance report",
    ],
    highlighted: true,
  },
  {
    id: "expedition",
    name: "Expedition",
    price: "Custom",
    blurb: "An on-location campaign series for destinations & flagships.",
    features: [
      "Multi-episode series",
      "On-location production crew",
      "Dedicated landing page content",
      "Usage rights: 12 months",
      "Quarterly strategy support",
    ],
    highlighted: false,
  },
] as const;

export const process = [
  { step: "01", title: "Brief", text: "We align on goals, audience and what success looks like." },
  { step: "02", title: "Concept", text: "I pitch story angles and a clear production plan within a week." },
  { step: "03", title: "Create", text: "Shoot, edit, review. Two revision rounds are always included." },
  { step: "04", title: "Launch", text: "Coordinated publishing across every channel, then a full report." },
] as const;

export const collabFaqs = [
  {
    id: "disclosure",
    question: "Do you disclose sponsored content?",
    answer:
      "Always. Every partnership is clearly labelled in line with platform rules and local regulations.",
  },
  {
    id: "approval",
    question: "Can we approve the script?",
    answer:
      "You approve the brief and the rough cut for factual accuracy. Creative direction stays with me, that's why audiences trust it.",
  },
  {
    id: "exclusive",
    question: "Do you take competing brands?",
    answer:
      "Not in the same category within 90 days of a campaign. Exclusivity windows can be extended on request.",
  },
  {
    id: "payment",
    question: "What are the payment terms?",
    answer: "50% on signing, 50% on delivery. Invoices in USD, EUR or BDT.",
  },
] as const;
