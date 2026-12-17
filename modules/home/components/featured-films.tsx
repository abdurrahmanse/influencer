"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCallback } from "react";
import { videos } from "@/modules/videos/data";
import { VideoCard } from "@/modules/videos/components/video-card";
import { Button } from "@/shared/ui/button";
import { Container, Section } from "@/shared/ui/container";
import { SectionHeading } from "@/shared/ui/section-heading";

const featured = videos.filter((v) => v.featured);

export function FeaturedFilms() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", dragFree: false }, [
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);
  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Featured films"
          title="Watch where the road took me"
          description="Long-form journeys shot on location, from desert nights to neon cities."
          action={
            <div className="flex items-center gap-3">
              <Button variant="glass" size="icon" onClick={prev} aria-label="Previous film">
                <ArrowLeft />
              </Button>
              <Button variant="glass" size="icon" onClick={next} aria-label="Next film">
                <ArrowRight />
              </Button>
              <Button asChild variant="outline">
                <Link href="/videos">All films</Link>
              </Button>
            </div>
          }
        />
      </Container>

      <div ref={emblaRef} className="overflow-hidden pl-[max(1.25rem,calc((100vw-80rem)/2+3rem))]" data-cursor="drag">
        <div className="flex gap-6 pr-6">
          {featured.map((video) => (
            <div key={video.slug} className="min-w-0 flex-[0_0_85%] sm:flex-[0_0_52%] lg:flex-[0_0_36%]">
              <VideoCard video={video} />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
