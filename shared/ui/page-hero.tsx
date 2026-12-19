import type { ReactNode } from "react";
import { AuroraBackdrop } from "@/shared/components/aurora-backdrop";
import { Eyebrow } from "@/shared/components/eyebrow";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Container } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/reveal";
import { RotatingStamp } from "@/shared/ui/rotating-stamp";
import { SplitHeading } from "@/shared/ui/split-heading";
import { TiltCard } from "@/shared/ui/tilt-card";

export type PageHeroVariant = "editorial" | "cinema" | "atlas" | "magazine" | "studio";

type HeroStat = { label: string; value: string };

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  variant?: PageHeroVariant;
  image?: string;
  metaTag?: string;
  stats?: readonly HeroStat[];
  children?: ReactNode;
};

function HeroStatsRow({ stats }: { stats?: readonly HeroStat[] }) {
  if (!stats?.length) return null;
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {stats.map((s) => (
        <div key={s.label} className="glass rounded-2xl px-4 py-2.5">
          <p className="font-display text-xl font-medium text-primary">{s.value}</p>
          <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  variant = "editorial",
  image,
  metaTag,
  stats,
  children,
}: PageHeroProps) {
  if (variant === "cinema") {
    return (
      <section className="relative flex min-h-[72dvh] items-end overflow-hidden pt-36 pb-16 sm:pt-44">
        {image && (
          <ArtImage
            src={image}
            seed={eyebrow}
            variant="landscape"
            alt={title}
            priority
            className="scale-105 opacity-70"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-black/45" />
        <div className="viewfinder-corners pointer-events-none absolute inset-4 sm:inset-8" />

        <Container className="relative">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
            <Badge variant="glass" className="gap-2 text-white">
              <span className="size-2 animate-pulse rounded-full bg-primary" />
              {metaTag ?? "4K ARCHIVE"}
            </Badge>
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>

          <SplitHeading
            as="h1"
            trigger="mount"
            text={title}
            className="max-w-5xl font-display text-[clamp(2.8rem,7vw,6.2rem)] leading-[0.96] font-medium tracking-tighter text-balance"
          />

          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            {description && (
              <Reveal delay={0.45}>
                <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                  {description}
                </p>
              </Reveal>
            )}
            {stats && <HeroStatsRow stats={stats} />}
          </div>
          {children && (
            <Reveal delay={0.65} className="mt-8">
              {children}
            </Reveal>
          )}
        </Container>
      </section>
    );
  }

  if (variant === "magazine") {
    return (
      <section className="relative overflow-hidden pt-36 pb-14 sm:pt-44">
        <AuroraBackdrop opacity="subtle" fadeBottom />
        <Container className="relative">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-y py-3 text-xs font-bold tracking-[0.26em] uppercase">
            <span className="text-primary">{eyebrow}</span>
            <span className="text-muted-foreground">{metaTag ?? "EDITORIAL DISPATCH"}</span>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-[1.35fr_0.65fr]">
            <SplitHeading
              as="h1"
              trigger="mount"
              text={title}
              className="font-display text-[clamp(2.8rem,7.2vw,6.4rem)] leading-[0.95] font-medium tracking-tighter text-balance"
            />
            <div className="space-y-5">
              {description && (
                <Reveal delay={0.45}>
                  <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
                </Reveal>
              )}
              {children && <Reveal delay={0.6}>{children}</Reveal>}
            </div>
          </div>

          {image && (
            <Reveal delay={0.5} variant="scale" className="mt-10">
              <div className="glass relative aspect-[21/7] overflow-hidden rounded-[2rem]">
                <ArtImage src={image} seed={eyebrow} variant="landscape" alt={title} priority />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                {metaTag && (
                  <Badge variant="glass" className="absolute right-5 bottom-5 text-white">
                    {metaTag}
                  </Badge>
                )}
              </div>
            </Reveal>
          )}
        </Container>
      </section>
    );
  }

  if (variant === "atlas" || variant === "studio") {
    return (
      <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44">
        <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-75" />
        <AuroraBackdrop opacity="medium" fadeBottom />
        <Container className="relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Reveal variant="blur">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <Eyebrow>{eyebrow}</Eyebrow>
                {metaTag && <Badge variant="glass">{metaTag}</Badge>}
              </div>
            </Reveal>
            <SplitHeading
              as="h1"
              trigger="mount"
              text={title}
              className="font-display text-[clamp(2.6rem,6.5vw,5.6rem)] leading-[0.98] font-medium tracking-tighter text-balance"
            />
            {description && (
              <Reveal delay={0.45}>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                  {description}
                </p>
              </Reveal>
            )}
            <HeroStatsRow stats={stats} />
            {children && (
              <Reveal delay={0.65} className="mt-8">
                {children}
              </Reveal>
            )}
          </div>

          {image && (
            <Reveal delay={0.35} variant="scale">
              <TiltCard max={6}>
                <div
                  className={
                    variant === "atlas"
                      ? "glass relative aspect-[4/3] overflow-hidden rounded-[2rem] border-gradient"
                      : "glass relative aspect-[4/5] overflow-hidden rounded-[2rem]"
                  }
                >
                  <ArtImage src={image} seed={eyebrow} variant="landscape" alt={title} priority />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  {variant === "studio" && (
                    <Badge variant="glass" className="absolute top-5 left-5 gap-2 text-white">
                      <span className="size-2 rounded-full bg-brand-4" />
                      {metaTag ?? "AVAILABLE"}
                    </Badge>
                  )}
                  <p className="absolute inset-x-0 bottom-0 p-6 font-display text-xl text-white">
                    {metaTag ?? eyebrow}
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          )}
        </Container>
      </section>
    );
  }

  /* Default: "editorial" asymmetric split with tilted photo & rotating seal */
  return (
    <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44">
      <AuroraBackdrop opacity="medium" fadeBottom />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <Reveal variant="blur">
            <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading
            as="h1"
            trigger="mount"
            text={title}
            className="font-display text-[clamp(2.7rem,6.8vw,5.8rem)] leading-[0.97] font-medium tracking-tighter text-balance"
          />
          {description && (
            <Reveal delay={0.45}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                {description}
              </p>
            </Reveal>
          )}
          <HeroStatsRow stats={stats} />
          {children && (
            <Reveal delay={0.65} className="mt-8">
              {children}
            </Reveal>
          )}
        </div>

        {image && (
          <Reveal delay={0.35} variant="scale" className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <TiltCard max={7}>
              <div className="glass relative aspect-[3/4] overflow-hidden rounded-[2.25rem]">
                <ArtImage src={image} seed={eyebrow} variant="fashion" alt={title} priority />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                {metaTag && (
                  <Badge variant="glass" className="absolute top-5 left-5 text-white">
                    {metaTag}
                  </Badge>
                )}
              </div>
            </TiltCard>
            <RotatingStamp
              text={`${eyebrow.toUpperCase()} · ${metaTag ?? "2026"} · `}
              size={104}
              className="absolute -right-4 -bottom-5 hidden sm:grid"
            />
          </Reveal>
        )}
      </Container>
    </section>
  );
}
