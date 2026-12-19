import type { ArtVariant } from "@/shared/lib/art";

export type Destination = {
  slug: string;
  name: string;
  country: string;
  region: string;
  coordinates: string;
  /** Position on the stylised world map, in percent (x: west→east, y: north→south). */
  map: { x: number; y: number };
  bestSeason: string;
  days: number;
  year: number;
  tagline: string;
  summary: string;
  highlights: readonly string[];
  itinerary: readonly { day: string; title: string; text: string }[];
  art: { seed: string; variant: ArtVariant };
  image?: string;
};

export const travelPage = {
  metadata: {
    title: "Journeys",
    description: "An atlas of every expedition: itineraries, highlights and the stories behind them.",
  },
  hero: {
    eyebrow: "Journeys",
    title: "An atlas of places worth the long way round.",
    description: "Every expedition, mapped. Pick a pin, read the story, steal the itinerary.",
    image: "/images/patagonia-peaks.jpg",
    metaTag: "63 COUNTRIES · 142K KM",
    stats: [
      { label: "Countries", value: "63" },
      { label: "Continents", value: "6" },
      { label: "Chapters", value: "06" },
    ],
  },
  detail: {
    backLabel: "All journeys",
    storyHeading: "The story",
    highlightsHeading: "Highlights",
    itineraryHeading: "Itinerary",
    relatedHeading: "Keep exploring",
  },
} as const;

export const destinations: readonly Destination[] = [
  {
    slug: "sahara-morocco",
    name: "The Sahara",
    country: "Morocco",
    region: "Africa",
    coordinates: "31.1°N · 4.0°W",
    map: { x: 48, y: 46 },
    bestSeason: "Oct – Apr",
    days: 6,
    year: 2026,
    tagline: "Where the horizon is the only landmark.",
    summary:
      "Six days from Marrakech to the dunes of Erg Chebbi, sleeping in a nomad camp and filming the stars with nothing between the lens and the universe.",
    highlights: ["Erg Chebbi sunrise ride", "Nomad camp under the Milky Way", "Aït Benhaddou by drone"],
    itinerary: [
      {
        day: "Day 1–2",
        title: "Marrakech to Ouarzazate",
        text: "Cross the High Atlas via Tizi n'Tichka and walk the clay streets of Aït Benhaddou.",
      },
      {
        day: "Day 3–4",
        title: "Dades Gorge to Merzouga",
        text: "Switchback roads, then the first dunes glowing at golden hour.",
      },
      {
        day: "Day 5–6",
        title: "Into the Erg",
        text: "Camel trek at dusk, drum circle, and a full night of astrophotography.",
      },
    ],
    art: { seed: "sahara", variant: "landscape" },
    image: "/images/sahara-dunes.jpg",
  },
  {
    slug: "kyoto-japan",
    name: "Kyoto",
    country: "Japan",
    region: "Asia",
    coordinates: "35.0°N · 135.7°E",
    map: { x: 83, y: 38 },
    bestSeason: "Mar – May",
    days: 9,
    year: 2026,
    tagline: "Quiet temples, louder stories.",
    summary:
      "Nine slow days between Fushimi Inari before sunrise, Arashiyama in fog and tiny kissaten that have not changed since 1962.",
    highlights: ["Fushimi Inari at 5 a.m.", "Tea ceremony in Uji", "Gion alleys after midnight"],
    itinerary: [
      {
        day: "Day 1–3",
        title: "Higashiyama",
        text: "Old wooden lanes, Kiyomizu-dera and the best matcha I have ever tasted.",
      },
      {
        day: "Day 4–6",
        title: "Arashiyama & Uji",
        text: "Bamboo in morning fog, river boats and a private tea lesson.",
      },
      {
        day: "Day 7–9",
        title: "Night Kyoto",
        text: "Lantern-lit Pontocho, hidden jazz bars and the film that started it all.",
      },
    ],
    art: { seed: "kyoto", variant: "orbit" },
    image: "/images/kyoto-night.jpg",
  },
  {
    slug: "ring-road-iceland",
    name: "The Ring Road",
    country: "Iceland",
    region: "Europe",
    coordinates: "64.1°N · 21.9°W",
    map: { x: 42, y: 20 },
    bestSeason: "Jun – Sep",
    days: 7,
    year: 2026,
    tagline: "One road. Every kind of weather.",
    summary:
      "A 1,332 km loop around the island in a campervan: glaciers, geothermal pools and waterfalls you can walk behind.",
    highlights: ["Jökulsárlón glacier lagoon", "Seljalandsfoss walk-behind", "Midnight sun in Mývatn"],
    itinerary: [
      { day: "Day 1–2", title: "South Coast", text: "Skógafoss, Reynisfjara and a very windy first night." },
      {
        day: "Day 3–5",
        title: "East Fjords & North",
        text: "Empty roads, reindeer and the sulphur steam of Námaskarð.",
      },
      { day: "Day 6–7", title: "Snæfellsnes", text: "Lava fields, Kirkjufell and a final soak at dawn." },
    ],
    art: { seed: "iceland", variant: "landscape" },
    image: "/images/iceland-road.jpg",
  },
  {
    slug: "santorini-greece",
    name: "Santorini",
    country: "Greece",
    region: "Europe",
    coordinates: "36.4°N · 25.4°E",
    map: { x: 54, y: 33 },
    bestSeason: "May – Jun",
    days: 5,
    year: 2025,
    tagline: "The postcard, minus the queue.",
    summary:
      "Five days finding the version of Santorini that exists before 8 a.m. and after the last cruise ship leaves.",
    highlights: ["Imerovigli sunrise", "Amoudi Bay swim", "Wine tasting at Santo"],
    itinerary: [
      {
        day: "Day 1–2",
        title: "Fira to Oia trail",
        text: "The 10 km caldera walk with sea on one side and whitewash on the other.",
      },
      {
        day: "Day 3–5",
        title: "South & Vineyards",
        text: "Red Beach, Akrotiri and sunset wine on volcanic soil.",
      },
    ],
    art: { seed: "santorini", variant: "landscape" },
    image: "/images/santorini-dawn.jpg",
  },
  {
    slug: "sylhet-bangladesh",
    name: "Sylhet",
    country: "Bangladesh",
    region: "Asia",
    coordinates: "24.9°N · 91.9°E",
    map: { x: 74, y: 44 },
    bestSeason: "Jun – Sep",
    days: 4,
    year: 2025,
    tagline: "Home has its own wonders.",
    summary:
      "Four monsoon days through tea estates, Ratargul swamp forest and the misty border hills of Jaflong.",
    highlights: ["Ratargul swamp boat ride", "Tea garden sunrise", "Jaflong stone river"],
    itinerary: [
      { day: "Day 1–2", title: "Tea country", text: "Srimangal's seven-layer tea and rain on the leaves." },
      {
        day: "Day 3–4",
        title: "Ratargul & Jaflong",
        text: "Paddling through flooded forest, then crystal rivers at the border.",
      },
    ],
    art: { seed: "sylhet", variant: "abstract" },
    image: "/images/dhaka-food.jpg",
  },
  {
    slug: "patagonia-chile",
    name: "Patagonia",
    country: "Chile",
    region: "South America",
    coordinates: "50.9°S · 73.4°W",
    map: { x: 26, y: 82 },
    bestSeason: "Nov – Mar",
    days: 10,
    year: 2024,
    tagline: "The end of the map is just the beginning.",
    summary:
      "Ten days of Torres del Paine's W Trek: wind that leans on you, granite towers and the bluest ice I have ever seen.",
    highlights: ["Base of the Towers at dawn", "Grey Glacier kayak", "Guanacos on the pampa"],
    itinerary: [
      { day: "Day 1–4", title: "West wing", text: "Grey Glacier, rope bridges and refugio dinners." },
      { day: "Day 5–7", title: "French Valley", text: "Hanging glaciers thundering from above." },
      { day: "Day 8–10", title: "The Towers", text: "A 4 a.m. climb for the sunrise everyone dreams about." },
    ],
    art: { seed: "patagonia", variant: "landscape" },
    image: "/images/patagonia-peaks.jpg",
  },
];

export const getDestination = (slug: string) => destinations.find((d) => d.slug === slug);
