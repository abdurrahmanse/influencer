"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Eye, Play } from "lucide-react";
import Link from "next/link";
import { useCallback, useState } from "react";
import { homeSections } from "@/data/home";
import { videos } from "@/data/videos";
import { VideoPlayerModal } from "@/modules/videos/components/video-player-modal";
import { cn } from "@/shared/lib/cn";
import { formatCompact, formatDate } from "@/shared/lib/format";
import { useBookmarksStore } from "@/shared/store/bookmarks-store";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Container, Section } from "@/shared/ui/container";
import { Dialog, DialogTrigger } from "@/shared/ui/dialog";
import { SectionHeading } from "@/shared/ui/section-heading";

const featured = videos.filter((v) => v.featured);

export function FeaturedFilms() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playerOpen, setPlayerOpen] = useState(false);
  const { videoSlugs, toggleVideo } = useBookmarksStore();

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, [
    Autoplay({ delay: 6000, stopOnInteraction: true, stopOnMouseEnter: true }),
  ]);
  const selectIndex = useCallback(
    (idx: number) => {
      const nextIdx = (idx + featured.length) % featured.length;
      setActiveIndex(nextIdx);
      emblaApi?.scrollTo(nextIdx);
    },
    [emblaApi],
  );
  const prev = useCallback(() => selectIndex(activeIndex - 1), [selectIndex, activeIndex]);
  const next = useCallback(() => selectIndex(activeIndex + 1), [selectIndex, activeIndex]);

  const active = featured[activeIndex] ?? featured[0];
  const section = homeSections.featuredFilms;

  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
          action={
            <div className="flex items-center gap-3">
              <Button variant="glass" size="icon" onClick={prev} aria-label="Previous film">
                <ArrowLeft />
              </Button>
              <Button variant="glass" size="icon" onClick={next} aria-label="Next film">
                <ArrowRight />
              </Button>
              <Button asChild variant="outline">
                <Link href={section.ctaHref}>{section.ctaLabel}</Link>
              </Button>
            </div>
          }
        />

        {/* Active Cinema Stage */}
        <Dialog open={playerOpen} onOpenChange={setPlayerOpen}>
          <DialogTrigger asChild>
            <button
              type="button"
              data-cursor="play"
              className="glass viewfinder-corners group relative block aspect-[16/9] w-full overflow-hidden rounded-[2.25rem] text-left sm:aspect-[21/9]"
            >
              <ArtImage
                src={active.image}
                seed={active.art.seed}
                variant={active.art.variant}
                alt={active.title}
                className="transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/15" />

              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-6 p-6 text-white sm:flex-row sm:items-end sm:p-10">
                <div className="max-w-2xl space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="glass" className="text-white">
                      {active.category}
                    </Badge>
                    <Badge variant="glass" className="text-white">
                      {active.duration}
                    </Badge>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-white/80">
                      <Eye className="size-3.5" /> {formatCompact(active.views)} views
                    </span>
                  </div>
                  <h3 className="font-display text-3xl leading-tight font-bold sm:text-5xl">
                    {active.title}
                  </h3>
                  <p className="line-clamp-2 text-sm text-white/75 sm:text-base">{active.description}</p>
                </div>

                <span className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-2xl transition-transform group-hover:scale-105 sm:self-end">
                  <Play className="size-4 fill-current" /> Watch Premiere
                </span>
              </div>
            </button>
          </DialogTrigger>

          {playerOpen && (
            <VideoPlayerModal
              video={active}
              open={playerOpen}
              saved={videoSlugs.includes(active.slug)}
              onToggleSave={() => toggleVideo(active.slug)}
            />
          )}
        </Dialog>

        {/* Filmstrip Selector Strip */}
        <div ref={emblaRef} className="mt-6 overflow-hidden" data-cursor="drag">
          <div className="flex gap-4">
            {featured.map((video, i) => {
              const isCurrent = i === activeIndex;
              return (
                <button
                  key={video.slug}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    "glass group flex min-w-0 flex-[0_0_82%] items-center gap-4 rounded-2xl p-3 text-left transition-all sm:flex-[0_0_46%] lg:flex-[0_0_28%]",
                    isCurrent ? "border-primary bg-primary/10" : "opacity-75 hover:opacity-100",
                  )}
                >
                  <div className="relative aspect-video w-24 shrink-0 overflow-hidden rounded-xl">
                    <ArtImage
                      src={video.image}
                      seed={video.art.seed}
                      variant={video.art.variant}
                      alt={video.title}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-primary uppercase">
                      0{i + 1} · {video.category}
                    </p>
                    <p className="mt-0.5 truncate font-display text-base font-bold">{video.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {formatCompact(video.views)} · {formatDate(video.date, "MMM yyyy")}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
