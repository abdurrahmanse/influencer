"use client";

import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { homeSections } from "@/data/home";
import { destinations } from "@/data/travel";
import { DestinationCard } from "@/modules/travel/components/destination-card";
import { AuroraBackdrop } from "@/shared/components/aurora-backdrop";
import { Eyebrow } from "@/shared/components/eyebrow";
import { registerGsap } from "@/shared/lib/gsap";
import { Button } from "@/shared/ui/button";

/** Pinned horizontal expedition gallery (desktop); native swipe on mobile. */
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

  const section = homeSections.travelShowcase;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-24 lg:flex lg:h-dvh lg:flex-col lg:justify-center lg:py-0"
    >
      <AuroraBackdrop opacity="subtle" />

      <div className="relative mx-auto mb-10 flex w-full max-w-7xl flex-col gap-6 px-5 sm:px-8 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div>
          <Eyebrow className="mb-4">{section.eyebrow}</Eyebrow>
          <h2 className="max-w-2xl font-display text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl">
            {section.titlePrefix} <span className="text-gradient-animated italic">{section.titleHighlight}</span>
          </h2>
        </div>
        <Button asChild variant="outline" className="self-start lg:self-auto">
          <Link href={section.ctaHref}>
            {section.ctaLabel} <ArrowRight />
          </Link>
        </Button>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar relative flex snap-x gap-6 overflow-x-auto px-5 pb-4 sm:px-8 lg:w-max lg:snap-none lg:overflow-visible lg:px-[max(3rem,calc((100vw-80rem)/2+3rem))]"
      >
        {destinations.map((d, i) => (
          <div key={d.slug} className="w-[78vw] shrink-0 snap-center sm:w-[44vw] lg:w-[26rem]">
            <DestinationCard destination={d} index={i} total={destinations.length} />
          </div>
        ))}
      </div>

      <div className="relative mx-auto mt-10 hidden h-0.5 w-full max-w-7xl bg-border px-12 lg:block">
        <div className="travel-progress h-full origin-left scale-x-0 bg-gradient-to-r from-primary to-brand-3" />
      </div>
    </section>
  );
}
