import type { Metadata } from "next";
import Link from "next/link";
import { LookbookShowcase } from "@/modules/lookbook/components/lookbook-showcase";
import { Button } from "@/shared/ui/button";
import { Container, Section } from "@/shared/ui/container";
import { PageHero } from "@/shared/ui/page-hero";

export const metadata: Metadata = {
  title: "Lookbook",
  description: "Editorial fashion shoots, campaign styling and outfit breakdowns from around the world.",
};

export default function LookbookPage() {
  return (
    <>
      <PageHero
        eyebrow="Fashion & Modeling"
        title="Dressed for the horizon, styled for the frame."
        description="Editorial campaigns, travel-ready silhouettes and piece-by-piece outfit credits from six seasons on the road."
      >
        <Button asChild variant="glass">
          <Link href="/collab">Book an editorial campaign</Link>
        </Button>
      </PageHero>
      <Section className="pt-8">
        <Container>
          <LookbookShowcase />
        </Container>
      </Section>
    </>
  );
}
