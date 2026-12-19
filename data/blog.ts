import type { ArtVariant } from "@/shared/lib/art";

export type PostCategory = "Field Notes" | "Gear" | "Creator Life" | "Guides";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  date: string;
  art: { seed: string; variant: ArtVariant };
  image?: string;
  body: string;
};

export const blogPage = {
  metadata: {
    title: "Journal",
    description: "Field notes, gear, guides and honest creator life.",
  },
  hero: {
    eyebrow: "The journal",
    title: "Slow stories for fast-moving lives.",
    description:
      "Field notes from the road, the gear that survives it, and the honest side of creating for a living.",
    image: "/images/santorini-dawn.jpg",
    metaTag: "FIELD JOURNAL · VOL VI",
  },
  searchPlaceholder: "Search journal…",
  emptyState: {
    title: "No stories match that search",
    description: "Try a different keyword or browse all journal categories.",
    actionLabel: "Clear filters",
  },
  article: {
    backLabel: "Journal",
    tocHeading: "In this story",
    gearCalloutPrefix: "Looking for gear mentioned?",
    gearCalloutLink: "Inspect the 35L Pack →",
    newsletterHeading: "Enjoyed this story?",
    newsletterDescription: "Get the next one in your inbox, plus a few places nobody told you about.",
    relatedHeading: "Keep reading",
  },
} as const;

export const postCategories = ["All", "Field Notes", "Gear", "Creator Life", "Guides"] as const;

export const posts: readonly Post[] = [
  {
    slug: "what-the-desert-taught-me-about-silence",
    title: "What the Desert Taught Me About Silence",
    excerpt: "A night in the Sahara without a signal, a schedule or a single notification.",
    category: "Field Notes",
    date: "2026-09-20",
    art: { seed: "sahara-notes", variant: "landscape" },
    image: "/images/sahara-dunes.jpg",
    body: `## The loudest quiet

At 2 a.m. in Erg Chebbi I realised I could hear my own pulse. No engines, no wind, no phone. Just a dune settling grain by grain.

I have spent a decade making content *about* places. That night I was simply **in** one.

> Silence is not the absence of sound. It is the presence of attention.

## Three things I changed after

- I leave the camera in the bag for the first hour in any new place.
- I write by hand every evening, even two lines.
- I schedule one "no-film" day per trip.

## Why it matters

Audiences do not remember settings. They remember **how a place made you feel**. Slowing down is not a cost to the content, it is the content.`,
  },
  {
    slug: "my-2026-travel-filmmaking-kit",
    title: "My 2026 Travel Filmmaking Kit",
    excerpt: "Everything that fits in one 35L backpack, and what I finally stopped carrying.",
    category: "Gear",
    date: "2026-08-02",
    art: { seed: "kit", variant: "orbit" },
    image: "/images/creator-kit.jpg",
    body: `## The rule: one bag

If it does not fit in a single 35L backpack, it does not travel. Here is the final list.

| Item | Why it stays |
| --- | --- |
| Mirrorless body, 24-70mm | Does 90% of every shot |
| Pocket gimbal | Smooth walking footage in 3 minutes |
| Compact drone | Scale and context |
| Wireless lav mic | Clean voice in wind |

## What I dropped

- A second lens I used twice in a year.
- A heavy tripod, replaced by a **clamp tripod** at a third of the weight.

## Final advice

Buy for the *story you tell most*, not the one you imagine telling.`,
  },
  {
    slug: "kyoto-in-9-days-a-slow-itinerary",
    title: "Kyoto in 9 Days: A Slow Itinerary",
    excerpt: "Skip the checklist. Here is how to actually feel the city.",
    category: "Guides",
    date: "2026-07-11",
    art: { seed: "kyoto-guide", variant: "orbit" },
    image: "/images/kyoto-night.jpg",
    body: `## Start early, end late

Kyoto belongs to the early risers. Be at **Fushimi Inari** by 5 a.m. and the gates are yours alone.

## Pace yourself

1. Two sights a day, maximum.
2. One long lunch.
3. One unplanned afternoon.

## Where I ate

- Kissaten near Nijo for morning toast
- A standing soba counter off Shijo
- Late-night yakitori in Pontocho

Go slowly. The city rewards it.`,
  },
  {
    slug: "how-i-grew-to-5-million-without-chasing-trends",
    title: "How I Grew to 5 Million Without Chasing Trends",
    excerpt: "Eight years, one rule: make the film you would want to watch.",
    category: "Creator Life",
    date: "2026-05-27",
    art: { seed: "growth", variant: "abstract" },
    image: "/images/iceland-road.jpg",
    body: `## It was never one viral video

People ask for the hack. There isn't one. There is **consistency**, **craft** and **care**.

## The pillars

- **Story first.** Every film has a question the viewer wants answered.
- **Sound design.** Half of cinematic is audio.
- **Honest titles.** Clickbait gets a click, not a subscriber.

> Your audience is not a number. It is a room of people who trusted you with their evening.

## What I would do again

Post less, make it better, and answer every comment for the first hour.`,
  },
  {
    slug: "packing-light-for-60-countries",
    title: "Packing Light for 60 Countries",
    excerpt: "The capsule wardrobe and the three-rule system that never fails.",
    category: "Guides",
    date: "2026-04-08",
    art: { seed: "packing", variant: "portrait" },
    image: "/images/lookbook-couture.jpg",
    body: `## Capsule, not closet

Seven tops, three bottoms, one jacket that works in rain, wind and a nice dinner.

## Three rules

1. Every item matches every other item.
2. Merino over cotton, always.
3. Leave 20% of the bag empty for souvenirs.

Travel is easier when your bag is lighter than your plans.`,
  },
  {
    slug: "burnout-on-the-road-and-how-i-recovered",
    title: "Burnout on the Road, and How I Recovered",
    excerpt: "A vulnerable post about the year I almost quit, and what brought me back.",
    category: "Creator Life",
    date: "2026-02-19",
    art: { seed: "burnout", variant: "portrait" },
    image: "/images/portrait-studio.jpg",
    body: `## The quiet crash

In 2024 I woke up in a beautiful hotel in Lisbon and felt nothing. The work I loved had turned into a to-do list.

## What helped

- Taking **six weeks off**, fully offline.
- Hiring an editor so I could hold the camera again.
- Therapy. Honestly, therapy.

## Where I am now

Slower, kinder to myself, and more creative than I have ever been. If you are in it too: *you are allowed to rest.*`,
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
