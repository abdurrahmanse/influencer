import type { Metadata } from "next";
import { collabFaqs, collabPage } from "@/data/collab";
import { headlineStats } from "@/data/site";
import { AudienceCharts } from "@/modules/collab/components/audience-charts";
import { CampaignMetrics } from "@/modules/collab/components/campaign-metrics";
import { MediaKitDialog } from "@/modules/collab/components/media-kit-dialog";
import { Packages } from "@/modules/collab/components/packages";
import { ProcessSteps } from "@/modules/collab/components/process-steps";
import { ContactForm } from "@/modules/contact/components/contact-form";
import { BrandsMarquee } from "@/modules/home/components/brands-marquee";
import { StatCard } from "@/shared/components/stat-card";
import { Card } from "@/shared/ui/card";
import { Container, Section } from "@/shared/ui/container";
import { FaqAccordion } from "@/shared/ui/faq-accordion";
import { PageHero } from "@/shared/ui/page-hero";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";

export const metadata: Metadata = collabPage.metadata;

export default function CollabPage() {
  return (
    <>
      <PageHero
        variant="studio"
        eyebrow={collabPage.hero.eyebrow}
        title={collabPage.hero.title}
        description={collabPage.hero.description}
        image={collabPage.hero.image}
        metaTag={collabPage.hero.metaTag}
        stats={collabPage.hero.stats}
      >
        <MediaKitDialog />
      </PageHero>

      <Section className="pt-8">
        <Container>
          <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {headlineStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <StatCard
                  label={s.label}
                  value={s.value}
                  suffix={s.suffix}
                  decimals={"decimals" in s ? s.decimals : 0}
                />
              </Reveal>
            ))}
          </div>
          <AudienceCharts />
          <CampaignMetrics />
        </Container>
      </Section>

      <BrandsMarquee />

      <Section>
        <Container>
          <SectionHeading
            align="center"
            eyebrow={collabPage.packagesSection.eyebrow}
            title={collabPage.packagesSection.title}
            description={collabPage.packagesSection.description}
          />
          <Packages />
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <SectionHeading
            eyebrow={collabPage.processSection.eyebrow}
            title={collabPage.processSection.title}
          />
          <ProcessSteps />
        </Container>
      </Section>

      <Section className="pt-0">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-8 font-display text-4xl font-medium tracking-tight">{collabPage.faqHeading}</h2>
            <FaqAccordion items={collabFaqs} />
          </div>
          <Card variant="strong" className="p-6 sm:p-10">
            <h2 className="mb-2 font-display text-3xl font-medium">{collabPage.pitchHeading}</h2>
            <p className="mb-8 text-muted-foreground">{collabPage.pitchDescription}</p>
            <ContactForm defaultTopic="Brand partnership" />
          </Card>
        </Container>
      </Section>
    </>
  );
}
