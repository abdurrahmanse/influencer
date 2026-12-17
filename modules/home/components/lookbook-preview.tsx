import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";
import { looks } from "@/modules/lookbook/data";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Container, Section } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";
import { TiltCard } from "@/shared/ui/tilt-card";

const featuredLooks = looks.filter((l) => l.featured).slice(0, 3);

export function LookbookPreview() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Fashion & Modeling"
          title="Editorial silhouettes on location"
          description="Six seasons of travel-inspired styling, campaign photography and curated wardrobe capsules."
          action={
            <Button asChild variant="outline">
              <Link href="/lookbook">
                Explore lookbook <ArrowRight />
              </Link>
            </Button>
          }
        />

        <div className="grid gap-6 md:grid-cols-3">
          {featuredLooks.map((look, i) => (
            <Reveal key={look.id} delay={i * 0.1}>
              <TiltCard max={6}>
                <Link
                  href="/lookbook"
                  data-cursor="view"
                  className="glass group relative block overflow-hidden rounded-[2rem]"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <ArtImage
                      seed={look.art.seed}
                      variant={look.art.variant}
                      alt={look.title}
                      className="transition-transform duration-[1100ms] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                    <Badge variant="glass" className="absolute top-5 left-5 text-white">
                      <Sparkles /> {look.season}
                    </Badge>
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <p className="flex items-center gap-1.5 text-xs font-bold tracking-widest text-white/75 uppercase">
                        <MapPin className="size-3.5" /> {look.location}
                      </p>
                      <h3 className="mt-1 font-display text-3xl font-medium">{look.title}</h3>
                      <p className="mt-2 text-xs text-white/75">
                        {look.client} · {look.pieces.length} pieces styled
                      </p>
                    </div>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
