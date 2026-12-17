import type { Metadata } from "next";
import Link from "next/link";
import { lookbookPage } from "@/data/lookbook";
import { LookbookShowcase } from "@/modules/lookbook/components/lookbook-showcase";
import { Button } from "@/shared/ui/button";
import { Container, Section } from "@/shared/ui/container";
import { PageHero } from "@/shared/ui/page-hero";

export const metadata: Metadata = lookbookPage.metadata;

export default function LookbookPage() {
  return (
    <>
      <PageHero
        variant="editorial"
        eyebrow={lookbookPage.hero.eyebrow}
        title={lookbookPage.hero.title}
        description={lookbookPage.hero.description}
        image={lookbookPage.hero.image}
        metaTag={lookbookPage.hero.metaTag}
      >
        <Button asChild variant="glass">
          <Link href={lookbookPage.hero.cta.href}>{lookbookPage.hero.cta.label}</Link>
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
