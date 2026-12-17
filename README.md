# Aria Noor — Creator, Model & Travel Influencer Portfolio Template

A production-grade **Next.js 16 + React 19 + Tailwind CSS v4 + shadcn/ui + Radix UI** frontend portfolio template crafted for travel vloggers, fashion/editorial models, lifestyle influencers, and video storytellers.

Built with a **Modular Monolith** architecture, a **multi-dimensional live Theme Studio** (6 color palettes, light/dark/system mode, 3 typography pairings, 3 surface systems, 3 corner-radius scales, and film grain toggle), **50+ active third-party packages**, interactive **Three.js / R3F 3D hero**, **GSAP ScrollTrigger**, **Lenis smooth scrolling**, **Recharts media-kit analytics**, **Skeleton loaders** on every route, and zero external runtime asset dependencies.

---

## Key Features

- **Multi-Dimensional Theme Studio (`Sheet` Drawer)**
  - **Appearance Mode**: Light, Dark, and System via `next-themes`
  - **6 Curated Color Palettes**: Aurora, Ocean, Forest, Royal, Gold, and Obsidian Rose (`[data-theme]`)
  - **3 Self-Hosted Font Pairings**: Editorial (*Fraunces + Manrope*), Runway (*Playfair Display + Plus Jakarta Sans*), Modernist (*Syne + DM Sans*) via `@fontsource-variable/*`
  - **3 Surface Systems**: Aurora Glass (backdrop-blur), Swiss Minimal (matte editorial), and Haute Luxe (luminous gradient borders)
  - **3 Corner Radius Scales**: Sharp, Soft, and Pill + Cinema Film Grain toggle
  - **Zero-FOUC Pre-Hydration Script** + one-click **Copy Theme CSS** export
- **Complete Multi-Page Creator Experience (13 Routes)**
  - `/` — 3D WebGL Hero (`@react-three/fiber`, `maath`), kinetic marquee, animated counters, Embla film carousel, Lookbook preview, GSAP pinned horizontal Travel Showcase, Journal preview, Creator Pulse social bento, Swiper brand testimonials, and CTA banner
  - `/about` — Portrait tilt card, career timeline, creator principles, and awards
  - `/videos` — Filterable film archive with search, platform toggle, sorting, bookmarking, and interactive preview player modal (`Dialog` + `Progress` + chapter scrubbers)
  - `/lookbook` — Editorial fashion & modeling showcase with season filters, `TiltCard`, bookmarking, and slide-over **Outfit Breakdown `Sheet` Drawer**
  - `/travel` & `/travel/[slug]` — Interactive SVG route map with animated flight paths and full destination itinerary pages
  - `/blog` & `/blog/[slug]` — Searchable Field Journal rendered with `react-markdown` + `remark-gfm`, reading-time calculation, scroll reading progress, Table of Contents, and bookmarking
  - `/gallery` — Masonry & uniform grid switcher with category filters, EXIF metadata, and `yet-another-react-lightbox` (Zoom, Fullscreen, Captions)
  - `/gear` — Creator 35L carry-on kit breakdown with live weight progress bar and Markdown packing list export
  - `/collab` — Interactive Media Kit preview (`Dialog`) with print-ready CSS (`@media print`) & `.txt` summary download, Recharts area/pie/bar analytics, KPI progress benchmarks, pricing packages, and FAQ accordion
  - `/links` — Link-in-bio mobile-first hub with featured release spotlight and inline newsletter signup
  - `/contact` — Zod-validated inquiry form (`react-hook-form`), optional budget selector, 2027 quarterly booking availability card, confetti celebration (`canvas-confetti`), and persistent **Inquiry Receipt Card**
- **Global Productivity & Polish**
  - `⌘K` / `Ctrl+K` **Command Palette** (`cmdk`) for pages, lookbook items, journeys, posts, and live theme switching
  - **Saved Collection `Sheet` Drawer** persisted in `localStorage` via Zustand (`persist`)
  - **Route Skeleton Loaders** (`loading.tsx`) across pages plus custom 404 (`not-found.tsx`) and error boundaries (`error.tsx`)

---

## Modular Monolith Architecture

```text
├── app/                          # Next.js App Router pages, layouts, metadata, loading skeletons
│   ├── layout.tsx                # Root shell, self-hosted variable fonts, pre-hydration ThemeScript
│   ├── globals.css               # Tailwind v4 @theme tokens, 6 palettes, fonts, surfaces, print CSS
│   ├── template.tsx              # Motion page-transition wrapper
│   ├── page.tsx                  # Home landing page
│   ├── about/                    # Creator story & timeline
│   ├── videos/                   # Films archive + skeleton
│   ├── lookbook/                 # Editorial fashion lookbook + skeleton
│   ├── travel/ & [slug]/         # Interactive atlas & destination itineraries
│   ├── blog/ & [slug]/           # Markdown field journal & reader tools
│   ├── gallery/                  # Masonry lightbox wall
│   ├── gear/                     # 35L travel filmmaking kit
│   ├── collab/                   # Media kit, Recharts analytics & packages
│   ├── links/                    # Link-in-bio creator hub
│   └── contact/                  # Inquiry form, receipt & availability
│
├── modules/                      # Self-contained domain feature modules (data + components + schemas)
│   ├── about/
│   ├── blog/
│   ├── collab/
│   ├── contact/
│   ├── gallery/
│   ├── gear/
│   ├── hero/
│   ├── home/
│   ├── layout/                   # Navbar, Footer, CommandPalette, ThemeSwitcher, SavedDrawer
│   ├── links/
│   ├── lookbook/
│   ├── newsletter/
│   ├── travel/
│   └── videos/
│
└── shared/                       # Cross-cutting infrastructure & UI design system
    ├── config/site.ts            # Global creator identity, navigation & social links
    ├── lib/                      # cn(), format(), gsap(), deterministic SVG art generator
    ├── providers/                # SmoothScrollProvider (Lenis + GSAP ticker), Providers
    ├── store/                    # Zustand stores (ui-store, bookmarks-store)
    ├── theme/                    # Theme registry, Zustand store, FOUC script, live CSS reader
    └── ui/                       # shadcn/ui + Radix primitives & animated building blocks
```

---

## Customization Guide

### 1. Rebrand Creator Identity
Edit `shared/config/site.ts` to update creator name, handle, bio, email, location, navigation links, social follower counts, and headline stats.

### 2. Update Content Data
All content is cleanly separated into typed module data files:
- `modules/videos/data.ts` — Films, views, platforms, categories
- `modules/lookbook/data.ts` — Editorial fashion shoots, palettes, outfit breakdowns
- `modules/travel/data.ts` — Destinations, map coordinates, day-by-day itineraries
- `modules/blog/data.ts` — Markdown articles & frontmatter
- `modules/gallery/data.ts` — Photos, dimensions, categories, EXIF tags
- `modules/gear/data.ts` — Camera & travel kit items and weights
- `modules/collab/data.ts` — Growth charts, demographics, pricing tiers, FAQs

### 3. Swap Deterministic Art for Real Photography
By default, `shared/ui/art-image.tsx` renders deterministic, zero-dependency generative SVG artwork via `shared/lib/art.ts`. To use your own high-resolution photos, add an `image` URL field to the data entries and pass it to `next/image` inside `shared/ui/art-image.tsx`.

### 4. Add a New Color Theme
1. Add a theme entry to `colorThemes` in `shared/theme/themes.ts`.
2. Define `[data-theme="your-id"]` and `[data-theme="your-id"].dark` CSS variables in `app/globals.css`.
It will automatically appear in both the **Theme Studio Drawer** and **`⌘K` Command Palette**.

---

## Tech Stack & Key Packages

- **Core**: Next.js 16 (`cacheComponents` + `partialPrefetching`), React 19, TypeScript 5, Tailwind CSS v4
- **UI Primitives**: Radix UI (`Dialog`, `DropdownMenu`, `Accordion`, `Tabs`, `Tooltip`, `Switch`, `Progress`, `Avatar`, `ScrollArea`, `Label`, `Separator`, `Slot`), `class-variance-authority`, `clsx`, `tailwind-merge`, `tw-animate-css`, `lucide-react`, `sonner`, `cmdk`
- **Motion & 3D**: `motion`, `gsap`, `@gsap/react`, `lenis`, `split-type`, `three`, `@react-three/fiber`, `@react-three/drei`, `maath`, `react-parallax-tilt`, `react-type-animation`, `react-countup`, `react-intersection-observer`, `react-fast-marquee`, `canvas-confetti`
- **Media, Charts & Forms**: `swiper`, `embla-carousel-react`, `embla-carousel-autoplay`, `yet-another-react-lightbox`, `react-masonry-css`, `recharts`, `react-markdown`, `remark-gfm`, `reading-time`, `react-hook-form`, `zod`, `@hookform/resolvers`, `date-fns`, `zustand`, `next-themes`, `usehooks-ts`
- **Typography**: Self-hosted `@fontsource-variable/fraunces`, `manrope`, `playfair-display`, `plus-jakarta-sans`, `syne`, `dm-sans`

---

## Scripts

```bash
npm install      # Install dependencies
npm run dev      # Start development server at http://localhost:3000
npm run lint     # Run ESLint (React 19 + Next.js core-web-vitals + TypeScript)
npm run build    # Create optimized production build
npm run start    # Serve production build
```
