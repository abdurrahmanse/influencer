import type { Metadata } from "next";
import { gearPage } from "@/data/gear";
import { GearShowcase } from "@/modules/gear/components/gear-showcase";
import { Container, Section } from "@/shared/ui/container";
import { PageHero } from "@/shared/ui/page-hero";

export const metadata: Metadata = gearPage.metadata;

export default function GearPage() {
  return (
    <>
      <PageHero
        variant="atlas"
        eyebrow={gearPage.hero.eyebrow}
        title={gearPage.hero.title}
        description={gearPage.hero.description}
        image={gearPage.hero.image}
        metaTag={gearPage.hero.metaTag}
        stats={gearPage.hero.stats}
      />
      <Section className="pt-8">
        <Container>
          <GearShowcase />
        </Container>
      </Section>
    </>
  );
}
