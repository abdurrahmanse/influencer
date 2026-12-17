import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { travelPage, type Destination } from "@/data/travel";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { SplitHeading } from "@/shared/ui/split-heading";

export function DestinationHero({ destination }: { destination: Destination }) {
  return (
    <section className="relative flex min-h-[80dvh] items-end overflow-hidden pt-40 pb-16">
      <ArtImage
        src={destination.image}
        seed={destination.art.seed}
        variant={destination.art.variant}
        alt={`${destination.name}, ${destination.country}`}
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-black/30" />
      <Container className="relative">
        <Button asChild variant="glass" size="sm" className="mb-8">
          <Link href="/travel">
            <ArrowLeft /> {travelPage.detail.backLabel}
          </Link>
        </Button>
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <Badge variant="glass">{destination.country}</Badge>
          <Badge variant="default">{destination.coordinates}</Badge>
        </div>
        <SplitHeading
          as="h1"
          trigger="mount"
          text={destination.name}
          className="font-display text-[clamp(3.5rem,12vw,10rem)] leading-[0.9] font-medium tracking-tighter"
        />
        <p className="mt-6 max-w-2xl text-xl text-foreground/80">{destination.tagline}</p>
      </Container>
    </section>
  );
}
