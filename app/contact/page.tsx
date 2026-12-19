import { Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { contactFaqs, contactPage } from "@/data/contact";
import { site } from "@/data/site";
import { AvailabilityCard } from "@/modules/contact/components/availability-card";
import { ContactForm } from "@/modules/contact/components/contact-form";
import { InfoTile } from "@/shared/components/info-tile";
import { SocialLinks } from "@/shared/components/social-links";
import { Card } from "@/shared/ui/card";
import { Container, Section } from "@/shared/ui/container";
import { FaqAccordion } from "@/shared/ui/faq-accordion";
import { PageHero } from "@/shared/ui/page-hero";
import { Reveal } from "@/shared/ui/reveal";

export const metadata: Metadata = contactPage.metadata;

export default function ContactPage() {
  return (
    <>
      <PageHero
        variant="studio"
        eyebrow={contactPage.hero.eyebrow}
        title={contactPage.hero.title}
        description={contactPage.hero.description}
        image={contactPage.hero.image}
        metaTag={contactPage.hero.metaTag}
        stats={contactPage.hero.stats}
      />
      <Section className="pt-8">
        <Container className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal>
            <Card variant="strong" className="p-6 sm:p-10">
              <ContactForm />
            </Card>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5">
            <Card className="gap-5 p-6">
              <InfoTile
                icon={Mail}
                label={contactPage.emailLabel}
                value={site.email}
                href={`mailto:${site.email}`}
                bare
              />
              <InfoTile
                icon={MapPin}
                label={contactPage.locationLabel}
                value={site.location}
                tone="violet"
                bare
              />
            </Card>
            <AvailabilityCard />
            <Card className="gap-3 p-6">
              <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                {contactPage.socialsHeading}
              </p>
              <SocialLinks variant="grid" showFollowers={false} />
            </Card>
          </Reveal>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container className="max-w-3xl">
          <h2 className="mb-8 text-center font-display text-4xl font-bold tracking-tight">
            {contactPage.faqHeading}
          </h2>
          <FaqAccordion items={contactFaqs} />
        </Container>
      </Section>
    </>
  );
}
