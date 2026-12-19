import Link from "next/link";
import { aboutPage } from "@/data/about";
import { site } from "@/data/site";
import { ArtImage } from "@/shared/ui/art-image";
import { Button } from "@/shared/ui/button";
import { Container, Section } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/reveal";
import { TiltCard } from "@/shared/ui/tilt-card";

export function AboutBio() {
  const { bio } = aboutPage;
  return (
    <Section className="pt-8">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal variant="scale">
          <TiltCard max={6}>
            <div className="glass relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <ArtImage
                src={bio.portraitImage}
                seed={bio.portraitSeed}
                variant="portrait"
                alt={bio.portraitAlt}
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
                <p className="font-display text-2xl">{site.name}</p>
                <p className="text-sm text-white/70">{site.location}</p>
              </div>
            </div>
          </TiltCard>
        </Reveal>

        <Reveal delay={0.1} className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          {bio.paragraphs.map((p) => (
            <p key={p.lead}>
              {p.lead}
              {p.strong && <strong className="text-foreground">{p.strong}</strong>}
              {p.tail}
            </p>
          ))}
          <div className="flex flex-wrap gap-4 pt-2">
            <Button asChild>
              <Link href={bio.primaryCta.href}>{bio.primaryCta.label}</Link>
            </Button>
            <Button asChild variant="glass">
              <Link href={bio.secondaryCta.href}>{bio.secondaryCta.label}</Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
