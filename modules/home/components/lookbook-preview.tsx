import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";
import { homeSections } from "@/data/home";
import { looks } from "@/data/lookbook";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Container, Section } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";
import { TiltCard } from "@/shared/ui/tilt-card";

const featuredLooks = looks.filter((l) => l.featured).slice(0, 3);

export function LookbookPreview() {
  const section = homeSections.lookbookPreview;
  const [heroLook, ...sideLooks] = featuredLooks;

  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
          action={
            <Button asChild variant="outline">
              <Link href={section.ctaHref}>
                {section.ctaLabel} <ArrowRight />
              </Link>
            </Button>
          }
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Towering 7-col Runway Cover */}
          <Reveal className="lg:col-span-7">
            <TiltCard max={5}>
              <Link
                href={section.ctaHref}
                data-cursor="view"
                className="glass group relative block h-full overflow-hidden rounded-[2.25rem]"
              >
                <div className="relative aspect-[4/5] min-h-[26rem] overflow-hidden lg:h-full">
                  <ArtImage
                    src={heroLook.image}
                    seed={heroLook.art.seed}
                    variant={heroLook.art.variant}
                    alt={heroLook.title}
                    className="transition-transform duration-[1100ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute top-6 right-6 left-6 flex items-center justify-between gap-2">
                    <Badge variant="glass" className="text-white">
                      <Sparkles /> {heroLook.season}
                    </Badge>
                    <span className="flex -space-x-1.5">
                      {heroLook.palette.map((c) => (
                        <span
                          key={c}
                          className="size-5 rounded-full ring-2 ring-black/40"
                          style={{ background: c }}
                        />
                      ))}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                    <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.22em] text-brand-2 uppercase">
                      <MapPin className="size-3.5" /> {heroLook.location} · Photo by {heroLook.photographer}
                    </p>
                    <h3 className="mt-2 font-display text-4xl font-bold sm:text-5xl">{heroLook.title}</h3>
                    <p className="mt-3 max-w-lg text-sm text-white/80">{heroLook.notes}</p>
                  </div>
                </div>
              </Link>
            </TiltCard>
          </Reveal>

          {/* Staggered 5-col Editorial Pair */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {sideLooks.map((look, i) => (
              <Reveal key={look.id} delay={(i + 1) * 0.12}>
                <TiltCard max={6}>
                  <Link
                    href={section.ctaHref}
                    data-cursor="view"
                    className="glass group relative block overflow-hidden rounded-[2rem]"
                  >
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <ArtImage
                        src={look.image}
                        seed={look.art.seed}
                        variant={look.art.variant}
                        alt={look.title}
                        className="transition-transform duration-[1100ms] ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                      <Badge variant="glass" className="absolute top-4 left-4 text-white">
                        {look.season}
                      </Badge>
                      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                        <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-white/75 uppercase">
                          <MapPin className="size-3" /> {look.location}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-bold sm:text-3xl">{look.title}</h3>
                        <p className="mt-1 text-xs text-white/75">
                          {look.client} · {look.pieces.length} pieces styled
                        </p>
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
