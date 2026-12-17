import type { Metadata } from "next";
import { DestinationCard } from "@/modules/travel/components/destination-card";
import { TravelMap } from "@/modules/travel/components/travel-map";
import { destinations } from "@/modules/travel/data";
import { Container, Section } from "@/shared/ui/container";
import { PageHero } from "@/shared/ui/page-hero";
import { Reveal } from "@/shared/ui/reveal";

export const metadata: Metadata = {
  title: "Journeys",
  description: "An atlas of every expedition: itineraries, highlights and the stories behind them.",
};

export default function TravelPage() {
  return (
    <>
      <PageHero
        eyebrow="Journeys"
        title="An atlas of places worth the long way round."
        description="Every expedition, mapped. Pick a pin, read the story, steal the itinerary."
      />
      <Section className="pt-4">
        <Container>
          <Reveal variant="scale">
            <TravelMap destinations={destinations} />
          </Reveal>
        </Container>
      </Section>
      <Section className="pt-0">
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((d, i) => (
              <Reveal key={d.slug} delay={(i % 3) * 0.1}>
                <DestinationCard destination={d} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
