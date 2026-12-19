"use client";

import { useGSAP } from "@gsap/react";
import { ArrowRight, Compass } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import { homeSections } from "@/data/home";
import { destinations } from "@/data/travel";
import { DestinationCard } from "@/modules/travel/components/destination-card";
import { AuroraBackdrop } from "@/shared/components/aurora-backdrop";
import { Eyebrow } from "@/shared/components/eyebrow";
import { cn } from "@/shared/lib/cn";
import { registerGsap, ScrollTrigger } from "@/shared/lib/gsap";
import { getLenis } from "@/shared/providers/smooth-scroll-provider";
import { ArtImage } from "@/shared/ui/art-image";
import { Button } from "@/shared/ui/button";

const TOTAL = destinations.length;

/** Pinned horizontal expedition gallery with live compass HUD, dynamic backdrop & chapter scrubber. */
export function TravelShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const lastIdxRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const gsap = registerGsap();
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        const track = trackRef.current;
        if (!section || !track) return;

        const distance = () => Math.max(0, track.scrollWidth - section.clientWidth);

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextIdx = Math.min(TOTAL - 1, Math.round(self.progress * (TOTAL - 1)));
              if (nextIdx !== lastIdxRef.current) {
                lastIdxRef.current = nextIdx;
                setActiveIndex(nextIdx);
              }
            },
          },
        });

        stRef.current = tween.scrollTrigger ?? null;

        gsap.to(".travel-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
          },
        });

        gsap.to(".travel-compass", {
          rotate: 360,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
          },
        });

        return () => {
          stRef.current = null;
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const jumpToChapter = (index: number) => {
    setActiveIndex(index);
    lastIdxRef.current = index;

    const st = stRef.current;
    if (st && window.innerWidth >= 1024) {
      const ratio = TOTAL > 1 ? index / (TOTAL - 1) : 0;
      const targetY = st.start + (st.end - st.start) * ratio;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(targetY, { duration: 0.9 });
      else window.scrollTo({ top: targetY, behavior: "smooth" });
      return;
    }

    const card = trackRef.current?.children[index] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  const section = homeSections.travelShowcase;
  const activeDest = destinations[activeIndex] ?? destinations[0];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-24 lg:flex lg:h-dvh lg:flex-col lg:justify-center lg:py-8"
    >
      {/* Dynamic cross-fading destination backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDest.slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.22 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute inset-0 scale-110 blur-2xl"
          >
            <ArtImage
              src={activeDest.image}
              seed={activeDest.art.seed}
              variant={activeDest.art.variant}
              alt=""
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-60" />
      <AuroraBackdrop opacity="subtle" />

      {/* Header + Live Compass Telemetry HUD */}
      <div className="relative mx-auto mb-8 flex w-full max-w-7xl flex-col gap-6 px-5 sm:px-8 lg:mb-10 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div>
          <Eyebrow className="mb-3">{section.eyebrow}</Eyebrow>
          <h2 className="max-w-2xl font-display text-4xl leading-[1.03] font-bold tracking-tight text-balance sm:text-6xl">
            {section.titlePrefix}{" "}
            <span className="text-gradient-animated italic">{section.titleHighlight}</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
          <div className="glass-strong flex items-center gap-3.5 rounded-full py-2 pr-5 pl-2">
            <span className="grid size-10 place-items-center rounded-full bg-primary/15 text-primary">
              <Compass className="travel-compass size-5" />
            </span>
            <div className="leading-tight">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-primary uppercase">
                {String(activeIndex + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")} ·{" "}
                {activeDest.coordinates}
              </p>
              <p className="font-display text-base font-bold">{activeDest.name}</p>
            </div>
          </div>

          <Button asChild variant="outline">
            <Link href={section.ctaHref}>
              {section.ctaLabel} <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>

      {/* Horizontal Expedition Track */}
      <div
        ref={trackRef}
        className="no-scrollbar relative flex snap-x gap-6 overflow-x-auto px-5 pb-4 sm:px-8 lg:w-max lg:snap-none lg:overflow-visible lg:px-[max(3rem,calc((100vw-80rem)/2+3rem))]"
      >
        {destinations.map((d, i) => (
          <div
            key={d.slug}
            onMouseEnter={() => {
              if (window.innerWidth >= 1024 && !stRef.current) setActiveIndex(i);
            }}
            className={cn(
              "w-[80vw] shrink-0 snap-center transition-transform duration-500 sm:w-[21rem] lg:w-[clamp(17.5rem,23vw,22.5rem)]",
              i % 2 === 0 ? "lg:-translate-y-1.5" : "lg:translate-y-1.5",
            )}
          >
            <DestinationCard
              destination={d}
              index={i}
              total={TOTAL}
              active={i === activeIndex}
              className="lg:[&>div]:aspect-auto lg:[&>div]:h-[clamp(22rem,52vh,29rem)]"
            />
          </div>
        ))}
      </div>

      {/* Interactive Route Progress & Chapter Scrubber */}
      <div className="relative mx-auto mt-8 w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-3 flex items-center justify-between text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
          <span>{section.scrollHint}</span>
          <span>
            {activeDest.country} · {activeDest.days} days
          </span>
        </div>

        <div className="relative h-0.5 w-full overflow-hidden rounded-full bg-border">
          <div className="travel-progress h-full origin-left scale-x-0 bg-gradient-to-r from-primary via-brand-2 to-brand-3" />
        </div>

        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
          {destinations.map((d, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={d.slug}
                type="button"
                onClick={() => jumpToChapter(i)}
                aria-pressed={isActive}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-md"
                    : "glass text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                <span className="opacity-70">{String(i + 1).padStart(2, "0")}</span>
                <span>{d.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
