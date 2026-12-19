import type { Metadata } from "next";
import { aboutPage, timeline } from "@/data/about";
import { AboutBio } from "@/modules/about/components/about-bio";
import { AwardsStrip } from "@/modules/about/components/awards-strip";
import { ValuesGrid } from "@/modules/about/components/values-grid";
import { Timeline } from "@/shared/components/timeline";
import { Container, Section } from "@/shared/ui/container";
import { PageHero } from "@/shared/ui/page-hero";
import { SectionHeading } from "@/shared/ui/section-heading";

export const metadata: Metadata = aboutPage.metadata;

export default function AboutPage() {
  const milestones = timeline.map((t) => ({
    eyebrow: t.year,
    title: t.title,
    description: t.text,
  }));

  return (
    <>
      <PageHero
        variant="editorial"
        eyebrow={aboutPage.hero.eyebrow}
        title={aboutPage.hero.title}
        description={aboutPage.hero.description}
        image={aboutPage.hero.image}
        metaTag={aboutPage.hero.metaTag}
        stats={aboutPage.hero.stats}
      />
      <AboutBio />

      <Section>
        <Container>
          <SectionHeading
            eyebrow={aboutPage.timelineSection.eyebrow}
            title={aboutPage.timelineSection.title}
          />
          <Timeline items={milestones} variant="featured" className="mx-auto max-w-3xl" />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow={aboutPage.valuesSection.eyebrow}
            title={aboutPage.valuesSection.title}
            align="center"
          />
          <ValuesGrid />
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <AwardsStrip />
        </Container>
      </Section>
    </>
  );
}
