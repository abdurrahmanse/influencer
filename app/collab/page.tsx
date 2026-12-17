import type { Metadata } from "next";
import { AudienceCharts } from "@/modules/collab/components/audience-charts";
import { CampaignMetrics } from "@/modules/collab/components/campaign-metrics";
import { MediaKitDialog } from "@/modules/collab/components/media-kit-dialog";
import { Packages } from "@/modules/collab/components/packages";
import { collabFaqs, process } from "@/modules/collab/data";
import { ContactForm } from "@/modules/contact/components/contact-form";
import { BrandsMarquee } from "@/modules/home/components/brands-marquee";
import { headlineStats } from "@/shared/config/site";
import { Card } from "@/shared/ui/card";
import { Container, Section } from "@/shared/ui/container";
import { Counter } from "@/shared/ui/counter";
import { FaqAccordion } from "@/shared/ui/faq-accordion";
import { PageHero } from "@/shared/ui/page-hero";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";

export const metadata: Metadata = {
  title: "Collab & Media Kit",
  description: "Audience insights, partnership packages and how we can work together.",
};

export default function CollabPage() {
  return (
    <>
      <PageHero
        eyebrow="Collaborate"
        title="Reach people who actually watch to the end."
        description="Five million followers, an average 62% watch-through rate and an audience that books the trip."
      >
        <MediaKitDialog />
      </PageHero>

      <Section className="pt-8">
        <Container>
          <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {headlineStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <Card className="gap-2 p-6">
                  <p className="text-gradient font-display text-5xl font-medium tracking-tighter">
                    <Counter value={s.value} suffix={s.suffix} decimals={"decimals" in s ? s.decimals : 0} />
                  </p>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                </Card>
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
            eyebrow="Packages"
            title="Pick a format, make it yours"
            description="Every collaboration is custom. These are starting points."
          />
          <Packages />
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <SectionHeading eyebrow="How it works" title="From first hello to launch day" />
          <ol className="grid gap-5 md:grid-cols-4">
            {process.map((p, i) => (
              <Reveal as="li" key={p.step} delay={i * 0.1}>
                <Card className="h-full gap-3 p-6">
                  <span className="font-display text-5xl font-medium text-primary/40">{p.step}</span>
                  <h3 className="font-display text-2xl font-medium">{p.title}</h3>
                  <p className="text-muted-foreground">{p.text}</p>
                </Card>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-8 font-display text-4xl font-medium tracking-tight">Good to know</h2>
            <FaqAccordion items={collabFaqs} />
          </div>
          <Card variant="strong" className="p-6 sm:p-10">
            <h2 className="mb-2 font-display text-3xl font-medium">Pitch me your idea</h2>
            <p className="mb-8 text-muted-foreground">Tell me about your brand and what you have in mind.</p>
            <ContactForm defaultTopic="Brand partnership" />
          </Card>
        </Container>
      </Section>
    </>
  );
}
