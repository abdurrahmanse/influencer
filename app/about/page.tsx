import { Award } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { awards, timeline, values } from "@/modules/about/data";
import { site } from "@/shared/config/site";
import { ArtImage } from "@/shared/ui/art-image";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { Container, Section } from "@/shared/ui/container";
import { PageHero } from "@/shared/ui/page-hero";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";
import { TiltCard } from "@/shared/ui/tilt-card";

export const metadata: Metadata = {
  title: "About",
  description: `The story behind ${site.name}: from a one-way ticket to five million followers.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Hi, I'm Aria. I chase quiet moments in loud places."
      />

      <Section className="pt-8">
        <Container className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal variant="scale">
            <TiltCard max={6}>
              <div className="glass relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                <ArtImage seed="aria-portrait" variant="portrait" alt="Portrait of Aria Noor" priority />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
                  <p className="font-display text-2xl">{site.name}</p>
                  <p className="text-sm text-white/70">{site.location}</p>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              I grew up in Dhaka, where every street has a story and nobody is ever in a hurry to tell it.
              That patience shaped how I see the world: <strong className="text-foreground">look longer, listen closer</strong>.
            </p>
            <p>
              A decade ago I left a design career with a backpack and a borrowed camera. What began as a
              travel diary became films, a journal and a community of five million curious people.
            </p>
            <p>
              Today I work with a small, brilliant team to make long-form travel films, write field notes and
              partner with brands that share our values. The goal hasn&apos;t changed: make you feel like you were there.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button asChild>
                <Link href="/collab">Work with me</Link>
              </Button>
              <Button asChild variant="glass">
                <Link href="/videos">Watch my films</Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="The path" title="Ten years, six turning points" />
          <ol className="relative mx-auto max-w-3xl space-y-12 border-l-2 border-primary/30 pl-8 sm:pl-12">
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.year} delay={i * 0.05} className="relative">
                <span className="absolute top-2 -left-[2.55rem] size-4 rounded-full bg-primary ring-4 ring-background sm:-left-[3.55rem]" />
                <p className="font-display text-5xl font-medium text-gradient">{t.year}</p>
                <h3 className="mt-2 text-xl font-semibold">{t.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="Principles" title="What I stand for" align="center" />
          <div className="grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <Card className="h-full">
                  <CardHeader>
                    <span className="font-display text-5xl text-primary/40">0{i + 1}</span>
                    <CardTitle>{v.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-8">
                    <CardDescription className="text-base leading-relaxed">{v.text}</CardDescription>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <Card variant="strong" className="grid gap-6 p-8 sm:grid-cols-3 sm:p-10">
            {awards.map((a) => (
              <div key={a} className="flex items-start gap-4">
                <Award className="mt-1 size-6 shrink-0 text-brand-2" />
                <p className="font-semibold">{a}</p>
              </div>
            ))}
          </Card>
        </Container>
      </Section>
    </>
  );
}
