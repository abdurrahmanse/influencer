import { ArrowLeft, Calendar, Clock, Compass, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DestinationCard } from "@/modules/travel/components/destination-card";
import { destinations, getDestination } from "@/modules/travel/data";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Container, Section } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/reveal";
import { SplitHeading } from "@/shared/ui/split-heading";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/travel/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) return {};
  return { title: `${d.name}, ${d.country}`, description: d.summary };
}

export default async function DestinationPage({ params }: PageProps<"/travel/[slug]">) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) notFound();

  const related = destinations.filter((d) => d.slug !== destination.slug).slice(0, 3);
  const facts = [
    { icon: Calendar, label: "Best season", value: destination.bestSeason },
    { icon: Clock, label: "Duration", value: `${destination.days} days` },
    { icon: Compass, label: "Region", value: destination.region },
    { icon: MapPin, label: "Filmed", value: String(destination.year) },
  ];

  return (
    <>
      <section className="relative flex min-h-[80dvh] items-end overflow-hidden pt-40 pb-16">
        <ArtImage
          seed={destination.art.seed}
          variant={destination.art.variant}
          alt={`${destination.name}, ${destination.country}`}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-black/30" />
        <Container className="relative">
          <Button asChild variant="glass" size="sm" className="mb-8">
            <Link href="/travel">
              <ArrowLeft /> All journeys
            </Link>
          </Button>
          <Badge variant="glass" className="mb-5 block w-fit">
            {destination.country}
          </Badge>
          <SplitHeading
            as="h1"
            trigger="mount"
            text={destination.name}
            className="font-display text-[clamp(3.5rem,12vw,10rem)] leading-[0.9] font-medium tracking-tighter"
          />
          <p className="mt-6 max-w-2xl text-xl text-foreground/80">{destination.tagline}</p>
        </Container>
      </section>

      <Section className="pt-12">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.08}>
                <Card className="flex-row items-center gap-4 p-5">
                  <span className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary">
                    <f.icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold tracking-widest text-muted-foreground uppercase">{f.label}</span>
                    <span className="font-semibold">{f.value}</span>
                  </span>
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <Reveal>
                <h2 className="font-display text-4xl font-medium tracking-tight">The story</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{destination.summary}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <h3 className="mt-12 mb-5 text-xs font-bold tracking-[0.25em] text-primary uppercase">Highlights</h3>
                <ul className="space-y-3">
                  {destination.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3">
                      <span className="size-2 rounded-full bg-gradient-to-r from-primary to-brand-2" />
                      {h}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div>
              <h2 className="mb-8 font-display text-4xl font-medium tracking-tight">Itinerary</h2>
              <ol className="relative space-y-6 border-l-2 border-primary/30 pl-8">
                {destination.itinerary.map((step, i) => (
                  <Reveal as="li" key={step.title} delay={i * 0.12} className="relative">
                    <span className="absolute top-1.5 -left-[2.55rem] grid size-5 place-items-center rounded-full bg-primary ring-4 ring-background" />
                    <p className="text-xs font-bold tracking-[0.22em] text-primary uppercase">{step.day}</p>
                    <h3 className="mt-1 font-display text-2xl font-medium">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <h2 className="mb-10 font-display text-4xl font-medium tracking-tight">Keep exploring</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((d) => (
              <DestinationCard key={d.slug} destination={d} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
