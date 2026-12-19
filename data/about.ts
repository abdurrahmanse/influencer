export const aboutPage = {
  metadata: {
    title: "About",
    description: "The story behind Aria Noor: from a one-way ticket to five million followers.",
  },
  hero: {
    eyebrow: "About",
    title: "Hi, I'm Aria. I chase quiet moments in loud places.",
    description: "Ten years on the road, a 35L backpack and a studio built for honest visual storytelling.",
    image: "/images/portrait-studio.jpg",
    metaTag: "DHAKA · EVERYWHERE",
    stats: [
      { label: "Years on road", value: "10+" },
      { label: "Followers", value: "5.1M" },
      { label: "Awards", value: "3×" },
    ],
  },
  bio: {
    portraitSeed: "aria-portrait",
    portraitImage: "/images/portrait-studio.jpg",
    portraitAlt: "Portrait of Aria Noor",
    paragraphs: [
      {
        lead: "I grew up in Dhaka, where every street has a story and nobody is ever in a hurry to tell it. That patience shaped how I see the world: ",
        strong: "look longer, listen closer",
        tail: ".",
      },
      {
        lead: "A decade ago I left a design career with a backpack and a borrowed camera. What began as a travel diary became films, a journal and a community of five million curious people.",
        strong: "",
        tail: "",
      },
      {
        lead: "Today I work with a small, brilliant team to make long-form travel films, write field notes and partner with brands that share our values. The goal hasn't changed: make you feel like you were there.",
        strong: "",
        tail: "",
      },
    ],
    primaryCta: { label: "Work with me", href: "/collab" },
    secondaryCta: { label: "Watch my films", href: "/videos" },
  },
  timelineSection: {
    eyebrow: "The path",
    title: "Ten years, six turning points",
  },
  valuesSection: {
    eyebrow: "Principles",
    title: "What I stand for",
  },
} as const;

export const timeline = [
  {
    year: "2016",
    title: "The first backpack",
    text: "Quit a design job, bought a one-way ticket to Nepal and a second-hand camera.",
  },
  {
    year: "2018",
    title: "10K subscribers",
    text: "A single 8-minute film about a Himalayan tea house changed everything.",
  },
  {
    year: "2020",
    title: "Pivot to long-form",
    text: "Stuck at home, I learned editing, sound design and the grammar of cinema.",
  },
  {
    year: "2022",
    title: "1 million",
    text: "Sahara, Kyoto and Iceland series cross a million subscribers in one year.",
  },
  {
    year: "2024",
    title: "A pause",
    text: "Six weeks offline. Built a small team and rebuilt my relationship with the craft.",
  },
  {
    year: "2026",
    title: "5 million together",
    text: "Sixty-three countries, one growing community and a studio on wheels.",
  },
] as const;

export const values = [
  {
    title: "Story before spectacle",
    text: "A drone shot is nothing without a reason to care about what's below it.",
  },
  {
    title: "Respect the place",
    text: "Local guides, local food, local money. Leave every destination better than found.",
  },
  {
    title: "Honest by default",
    text: "Every partnership is disclosed. If I wouldn't use it, I won't post it.",
  },
  { title: "Slow is a superpower", text: "Fewer, better films. Time on location is the secret ingredient." },
] as const;

export const awards = [
  "Shorty Award · Best Travel Creator 2025",
  "Webby Honoree · Documentary Series 2024",
  "Travel Media Awards · Rising Voice 2023",
] as const;
