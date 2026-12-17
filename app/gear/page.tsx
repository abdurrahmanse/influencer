import type { Metadata } from "next";
import { GearShowcase } from "@/modules/gear/components/gear-showcase";
import { Container, Section } from "@/shared/ui/container";
import { PageHero } from "@/shared/ui/page-hero";

export const metadata: Metadata = {
  title: "Gear & Travel Kit",
  description: "Every camera, lens, microphone and travel essential inside Aria Noor's 35L backpack.",
};

export default function GearPage() {
  return (
    <>
      <PageHero
        eyebrow="In the 35L Pack"
        title="Everything I carry across 63 countries."
        description="No sponsored fluff—just the cameras, audio tools and travel workhorses that survived deserts, monsoons and 14-hour flights."
      />
      <Section className="pt-8">
        <Container>
          <GearShowcase />
        </Container>
      </Section>
    </>
  );
}
