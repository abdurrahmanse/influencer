import { Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { AvailabilityCard } from "@/modules/contact/components/availability-card";
import { ContactForm } from "@/modules/contact/components/contact-form";
import { contactFaqs } from "@/modules/contact/data";
import { site, socials } from "@/shared/config/site";
import { Card } from "@/shared/ui/card";
import { Container, Section } from "@/shared/ui/container";
import { FaqAccordion } from "@/shared/ui/faq-accordion";
import { PageHero } from "@/shared/ui/page-hero";
import { Reveal } from "@/shared/ui/reveal";
import { socialIcons } from "@/shared/ui/social-icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Collaborations, speaking, press or just a hello.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Say hello. I read everything."
        description="Collaborations, speaking, press or a simple thank-you, all welcome."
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
              <a href={`mailto:${site.email}`} className="flex items-center gap-4 hover:text-primary">
                <span className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary">
                  <Mail className="size-5" />
                </span>
                <span>
                  <span className="block text-xs font-bold tracking-widest text-muted-foreground uppercase">Email</span>
                  <span className="font-semibold">{site.email}</span>
                </span>
              </a>
              <div className="flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-3/15 text-brand-3">
                  <MapPin className="size-5" />
                </span>
                <span>
                  <span className="block text-xs font-bold tracking-widest text-muted-foreground uppercase">Based in</span>
                  <span className="font-semibold">{site.location}</span>
                </span>
              </div>
            </Card>
            <AvailabilityCard />
            <Card className="gap-3 p-6">
              <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Find me on</p>
              <ul className="grid grid-cols-2 gap-3">
                {socials.map((s) => {
                  const Icon = socialIcons[s.id];
                  return (
                    <li key={s.id}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        <Icon className="size-4" />
                        {s.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </Card>
          </Reveal>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container className="max-w-3xl">
          <h2 className="mb-8 text-center font-display text-4xl font-medium tracking-tight">Quick answers</h2>
          <FaqAccordion items={contactFaqs} />
        </Container>
      </Section>
    </>
  );
}
