import type { Metadata } from "next";
import { destinations, travelPage } from "@/data/travel";
import { DestinationCard } from "@/modules/travel/components/destination-card";
import { TravelMap } from "@/modules/travel/components/travel-map";
import { Container, Section } from "@/shared/ui/container";
import { PageHero } from "@/shared/ui/page-hero";
import { Reveal } from "@/shared/ui/reveal";

export const metadata: Metadata = travelPage.metadata;

export default function TravelPage() {
  return (
    <>
      <PageHero
        variant="atlas"
        eyebrow={travelPage.hero.eyebrow}
        title={travelPage.hero.title}
        description={travelPage.hero.description}
        image={travelPage.hero.image}
        metaTag={travelPage.hero.metaTag}
        stats={travelPage.hero.stats}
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
