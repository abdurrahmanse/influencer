import type { ReactNode } from "react";
import { Container } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/reveal";
import { SplitHeading } from "@/shared/ui/split-heading";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-40 pb-16 sm:pt-48">
      <div className="bg-aurora pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,var(--background))]" />
      <Container className="relative">
        <Reveal variant="blur">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.28em] text-primary uppercase">
            <span className="h-px w-10 bg-primary" />
            {eyebrow}
          </p>
        </Reveal>
        <SplitHeading
          as="h1"
          trigger="mount"
          text={title}
          className="max-w-5xl font-display text-[clamp(2.8rem,7.5vw,6.5rem)] leading-[0.98] font-medium tracking-tighter text-balance"
        />
        {description && (
          <Reveal delay={0.5}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{description}</p>
          </Reveal>
        )}
        {children && <Reveal delay={0.7} className="mt-10">{children}</Reveal>}
      </Container>
    </section>
  );
}
