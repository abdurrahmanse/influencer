"use client";

import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";
import { heroContent } from "@/data/home";
import { site } from "@/data/site";
import { AuroraBackdrop } from "@/shared/components/aurora-backdrop";
import { SocialLinks } from "@/shared/components/social-links";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { Magnetic } from "@/shared/ui/magnetic";
import { RotatingStamp } from "@/shared/ui/rotating-stamp";
import { SplitHeading } from "@/shared/ui/split-heading";
import { TiltCard } from "@/shared/ui/tilt-card";
import { HeroSceneLazy } from "./hero-scene-lazy";

export function Hero() {
  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden pt-28 pb-16 sm:pt-32">
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-75" />
      <AuroraBackdrop opacity="strong" fadeBottom />

      <div className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-55 lg:w-3/5">
        <HeroSceneLazy />
      </div>

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b pb-4 text-xs"
        >
          <Badge variant="glass" className="gap-2 py-1.5 pr-4 pl-3 normal-case tracking-wide">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-4 opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-brand-4" />
            </span>
            {heroContent.statusBadge}
          </Badge>
          <p className="hidden font-semibold tracking-[0.26em] text-muted-foreground uppercase sm:block">
            {heroContent.mastheadTag} · {site.year}
          </p>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SplitHeading
              as="h1"
              trigger="mount"
              delay={0.25}
              text={heroContent.headline}
              className="font-display text-[clamp(3.1rem,8vw,7rem)] leading-[0.93] font-bold tracking-tighter text-balance"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
            >
              {heroContent.introPrefix} <span className="font-semibold text-foreground">{site.name}</span>. I{" "}
              <TypeAnimation
                sequence={[...heroContent.typingSequence]}
                wrapper="span"
                speed={45}
                repeat={Infinity}
                className="font-semibold text-gradient-animated"
              />
              <br />
              {heroContent.introSuffix}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <Button asChild size="lg" data-cursor="play">
                  <Link href={heroContent.primaryCta.href}>
                    <Play className="fill-current" /> {heroContent.primaryCta.label}
                  </Link>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button asChild size="lg" variant="glass">
                  <Link href={heroContent.secondaryCta.href}>
                    {heroContent.secondaryCta.label} <ArrowUpRight />
                  </Link>
                </Button>
              </Magnetic>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.35, duration: 0.9 }}
            >
              <SocialLinks variant="pills" className="mt-10" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <TiltCard max={6}>
              <div className="glass viewfinder-corners relative aspect-[4/5] overflow-hidden rounded-[2.25rem] border-gradient">
                <ArtImage
                  src={heroContent.featuredImage}
                  seed="hero-editorial"
                  variant="fashion"
                  alt={`${site.name} — ${heroContent.featuredCaption}`}
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25" />

                <Badge variant="glass" className="absolute top-6 left-6 gap-2 text-white">
                  <span className="size-2 animate-pulse rounded-full bg-primary" />
                  {heroContent.recBadge}
                </Badge>

                <Link
                  href={heroContent.latestFilmChip.href}
                  data-cursor="play"
                  className="glass-strong group absolute right-5 bottom-5 left-5 flex items-center gap-3 rounded-2xl p-2.5 text-white transition-transform hover:-translate-y-1 sm:right-24"
                >
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-xl">
                    <ArtImage
                      src={heroContent.latestFilmChip.image}
                      seed="sahara-chip"
                      variant="landscape"
                      alt={heroContent.latestFilmChip.title}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-brand-2 uppercase">
                      {heroContent.latestFilmChip.eyebrow}
                    </p>
                    <p className="truncate font-display text-base font-bold">
                      {heroContent.latestFilmChip.title}
                    </p>
                  </div>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 size-3.5 fill-current" />
                  </span>
                </Link>
              </div>
            </TiltCard>

            <RotatingStamp
              text={heroContent.stampText}
              size={112}
              className="absolute -right-4 -bottom-6 z-30 hidden sm:grid"
            />
          </motion.div>
        </div>
      </Container>

      <motion.a
        href="#featured"
        aria-label="Scroll to content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="glass absolute bottom-6 left-1/2 hidden size-11 -translate-x-1/2 place-items-center rounded-full xl:grid"
      >
        <ArrowDown className="size-4 animate-bounce" />
      </motion.a>
    </section>
  );
}
