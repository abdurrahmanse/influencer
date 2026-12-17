"use client";

import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { DestinationCard } from "@/modules/travel/components/destination-card";
import { destinations } from "@/modules/travel/data";
import { registerGsap } from "@/shared/lib/gsap";
import { Button } from "@/shared/ui/button";

/** Pinned horizontal scroll-jacking gallery of destinations (desktop); native swipe on mobile. */
export function TravelShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const gsap = registerGsap();
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        const track = trackRef.current;
        if (!section || !track) return;

        const distance = () => Math.max(0, track.scrollWidth - section.clientWidth);

        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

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
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-24 lg:flex lg:h-dvh lg:flex-col lg:justify-center lg:py-0">
      <div className="bg-aurora pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto mb-10 flex w-full max-w-7xl flex-col gap-6 px-5 sm:px-8 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div>
          <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.28em] text-primary uppercase">
            <span className="h-px w-10 bg-primary" /> Journeys
          </p>
          <h2 className="max-w-2xl font-display text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl">
            Six chapters. One restless <span className="text-gradient-animated italic">compass.</span>
          </h2>
        </div>
        <Button asChild variant="outline" className="self-start lg:self-auto">
          <Link href="/travel">
            Open the atlas <ArrowRight />
          </Link>
        </Button>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar relative flex snap-x gap-6 overflow-x-auto px-5 pb-4 sm:px-8 lg:w-max lg:snap-none lg:overflow-visible lg:px-[max(3rem,calc((100vw-80rem)/2+3rem))]"
      >
        {destinations.map((d) => (
          <div key={d.slug} className="w-[78vw] shrink-0 snap-center sm:w-[44vw] lg:w-[26rem]">
            <DestinationCard destination={d} />
          </div>
        ))}
      </div>

      <div className="relative mx-auto mt-10 hidden h-0.5 w-full max-w-7xl bg-border px-12 lg:block">
        <div className="travel-progress h-full origin-left scale-x-0 bg-gradient-to-r from-primary to-brand-3" />
      </div>
    </section>
  );
}
