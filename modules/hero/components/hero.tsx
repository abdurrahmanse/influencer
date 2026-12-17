"use client";

import { ArrowDown, Play } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";
import { site, socials } from "@/shared/config/site";
import { formatCompact } from "@/shared/lib/format";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { Magnetic } from "@/shared/ui/magnetic";
import { SplitHeading } from "@/shared/ui/split-heading";
import { socialIcons } from "@/shared/ui/social-icons";
import { HeroSceneLazy } from "./hero-scene-lazy";

export function Hero() {
  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden pt-28 pb-16">
      <div className="bg-aurora pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,var(--background))]" />

      <Container className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Badge variant="glass" className="mb-8 gap-2 py-2 pr-4 pl-3 normal-case tracking-wide">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-4 opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-brand-4" />
              </span>
              Now exploring · Patagonia, Chile
            </Badge>
          </motion.div>

          <SplitHeading
            as="h1"
            trigger="mount"
            delay={0.3}
            text="Stories from the edge of the map."
            className="font-display text-[clamp(3rem,8.5vw,7.5rem)] leading-[0.95] font-medium tracking-tighter text-balance"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            I&apos;m {site.name}. I{" "}
            <TypeAnimation
              sequence={[
                "film cinematic journeys", 2200,
                "write field journals", 2200,
                "chase golden hours", 2200,
                "tell human stories", 2200,
              ]}
              wrapper="span"
              speed={45}
              repeat={Infinity}
              className="font-semibold text-gradient-animated"
            />
            <br />
            across 63 countries, with 5 million people along for the ride.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Button asChild size="lg" data-cursor="play">
                <Link href="/videos">
                  <Play className="fill-current" /> Watch the films
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="glass">
                <Link href="/travel">Explore journeys</Link>
              </Button>
            </Magnetic>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-12 flex flex-wrap gap-3"
          >
            {socials.map((s) => {
              const Icon = socialIcons[s.id];
              return (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass group flex items-center gap-2.5 rounded-full py-2 pr-4 pl-2 text-sm transition-transform hover:-translate-y-1"
                  >
                    <span className="grid size-8 place-items-center rounded-full bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-4" />
                    </span>
                    <span className="font-bold">{formatCompact(s.followers)}</span>
                    <span className="hidden text-muted-foreground sm:inline">{s.label}</span>
                  </a>
                </li>
              );
            })}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-xl lg:max-w-none"
        >
          <HeroSceneLazy />
        </motion.div>
      </Container>

      <motion.a
        href="#featured"
        aria-label="Scroll to content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="glass absolute bottom-8 left-1/2 hidden size-12 -translate-x-1/2 place-items-center rounded-full sm:grid"
      >
        <ArrowDown className="size-5 animate-bounce" />
      </motion.a>
    </section>
  );
}
