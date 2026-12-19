# Aria Noor — Creator & Influencer Portfolio

An editorial, motion-driven portfolio platform built for modern travel creators, video storytellers, and fashion models.

---

## What It Is

A complete, production-grade creator portfolio featuring an editorial magazine landing page, cinema film archive, fashion lookbook, interactive world atlas, Markdown field journal, masonry lightbox gallery, 35L filmmaking gear kit, live analytics media kit, link-in-bio hub, and brand booking desk.

## Why It Exists

Most creators outgrow basic link-in-bio pages or rigid one-page templates. Brands evaluating multi-million-audience partnerships need proof of craft, verified audience metrics, and a cohesive visual identity. This project gives creators and studios a flagship web presence that turns casual traffic into high-value collaborations—and lets teams rebrand or swap every piece of content in minutes without touching UI code.

## Impact & Highlights

- **Editorial Design & Motion**: Magazine-cover hero with Three.js light-field, 5 bespoke sub-page hero layouts (`editorial`, `cinema`, `atlas`, `magazine`, `studio`), custom editorial photography (`public/images/`), GSAP horizontal scroll showcase, and Lenis smooth scrolling.
- **Live Theme Studio**: Multi-dimensional theme customizer with 6 color palettes, Light/Dark/System modes, self-hosted Rajdhani typography (`700` titles / `600` text), 3 surface systems (Glass, Minimal, Luxe), 3 radius scales, film-grain toggle, zero-FOUC hydration, and one-click CSS export.
- **Zero Hardcoded Data**: All copy, stats, films, lookbook credits, itineraries, and articles live inside `data/`, cleanly separated from presentation for effortless updates or CMS integration.
- **Production Architecture**: Modular Monolith structure (`app/` → `modules/` → `shared/` → `data/`) with shadcn/ui + Radix primitives, route skeleton loaders, `⌘K` command palette, persistent saved bookmarks drawer, and print-ready media kit.

---

## Routes

| Route       | Purpose                                                                                |
| ----------- | -------------------------------------------------------------------------------------- |
| `/`         | Editorial magazine hero, cinema stage, lookbook spread, travel showcase & social bento |
| `/about`    | Creator story, career timeline, principles & awards                                    |
| `/videos`   | Searchable film archive with chapter-scrubbing preview player                          |
| `/lookbook` | Fashion & modeling showcase with outfit breakdown drawer                               |
| `/travel`   | Interactive dotted world map + expedition itineraries (`/travel/[slug]`)               |
| `/blog`     | Searchable Markdown field journal with reading progress & TOC (`/blog/[slug]`)         |
| `/gallery`  | Masonry / uniform photography wall with EXIF tags & fullscreen lightbox                |
| `/gear`     | 35L carry-on filmmaking kit with live weight tracker & Markdown export                 |
| `/collab`   | Recharts audience analytics, KPI benchmarks, packages & printable Media Kit            |
| `/links`    | Mobile-first link-in-bio hub with featured premiere & newsletter                       |
| `/contact`  | Validated inquiry form, 2027 booking availability & confirmation receipt               |

---

## Project Structure & Customization

```text
├── app/            # Next.js App Router pages, metadata & loading skeletons
├── data/           # Single source of truth for all site copy, media & datasets
├── modules/        # Self-contained feature modules (components & schemas)
├── shared/         # Reusable UI primitives, components, theme engine & stores
└── public/images/  # Bespoke editorial & travel photography
```

- **Rebrand**: Update identity, socials, and navigation in `data/site.ts`.
- **Edit Content**: Modify any dataset in `data/` (`home.ts`, `videos.ts`, `lookbook.ts`, `travel.ts`, `blog.ts`, `collab.ts`, `gear.ts`, `contact.ts`).
- **Extend Themes**: Add palettes or font pairings in `shared/theme/themes.ts` and `app/globals.css`.

---

## Quick Start

```bash
npm install
npm run dev        # Start dev server at http://localhost:3000
npm run typecheck  # Run TypeScript type check
npm run lint       # Run ESLint
npm run build      # Create production build
```
