import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { homeSections } from "@/data/home";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Container, Section } from "@/shared/ui/container";
import { Magnetic } from "@/shared/ui/magnetic";
import { Reveal } from "@/shared/ui/reveal";
import { RotatingStamp } from "@/shared/ui/rotating-stamp";

export function CtaBanner() {
  const section = homeSections.ctaBanner;
  return (
    <Section className="pt-8">
      <Container>
        <Reveal variant="scale">
          <div className="border-gradient relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center text-white sm:px-20 sm:py-24">
            <ArtImage
              src={section.backgroundImage}
              seed="cta-sahara"
              variant="landscape"
              alt={section.titleHighlight}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/65 to-black/55" />

            <RotatingStamp
              text={section.stampText}
              size={108}
              className="absolute top-6 right-6 hidden text-white sm:grid"
            />

            <div className="relative mx-auto max-w-3xl">
              <Badge variant="glass" className="mb-6 text-white">
                {section.eyebrow}
              </Badge>
              <h2 className="font-display text-5xl leading-[1.02] font-medium tracking-tight text-balance sm:text-7xl">
                {section.titlePrefix}{" "}
                <span className="text-gradient-animated italic">{section.titleHighlight}</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">{section.description}</p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Magnetic>
                  <Button asChild size="lg">
                    <Link href={section.primaryCta.href}>
                      {section.primaryCta.label} <ArrowUpRight />
                    </Link>
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button asChild size="lg" variant="glass" className="text-white">
                    <Link href={section.secondaryCta.href}>{section.secondaryCta.label}</Link>
                  </Button>
                </Magnetic>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
