"use client";

import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import type { Destination } from "@/data/travel";
import { cn } from "@/shared/lib/cn";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";

/** Stylised world map: dotted continents are suggested by a point grid, destinations are animated pins. */
export function TravelMap({ destinations }: { destinations: readonly Destination[] }) {
  const [active, setActive] = useState<string>(destinations[0].slug);
  const current = destinations.find((d) => d.slug === active) ?? destinations[0];

  return (
    <div className="glass relative overflow-hidden rounded-[2rem] p-4 sm:p-8">
      <div className="relative aspect-[2/1] w-full">
        <svg viewBox="0 0 100 50" className="absolute inset-0 size-full" aria-hidden>
          <defs>
            <pattern id="dots" width="1.6" height="1.6" patternUnits="userSpaceOnUse">
              <circle cx="0.8" cy="0.8" r="0.28" fill="currentColor" className="text-muted-foreground/40" />
            </pattern>
            <linearGradient id="route" x1="0" x2="1">
              <stop offset="0" stopColor="var(--primary)" />
              <stop offset="1" stopColor="var(--brand-3)" />
            </linearGradient>
          </defs>
          <rect width="100" height="50" fill="url(#dots)" />
          {destinations.slice(1).map((d, i) => {
            const from = destinations[i];
            const mx = (from.map.x + d.map.x) / 2;
            const my = Math.min(from.map.y, d.map.y) / 2 - 4;
            return (
              <motion.path
                key={d.slug}
                d={`M${from.map.x} ${from.map.y / 2} Q${mx} ${my} ${d.map.x} ${d.map.y / 2}`}
                fill="none"
                stroke="url(#route)"
                strokeWidth={0.22}
                strokeDasharray="0.9 0.9"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.9 }}
                viewport={{ once: true }}
                transition={{ duration: 1.8, delay: i * 0.3 }}
              />
            );
          })}
        </svg>

        {destinations.map((d) => {
          const isActive = d.slug === active;
          return (
            <button
              key={d.slug}
              type="button"
              onClick={() => setActive(d.slug)}
              onMouseEnter={() => setActive(d.slug)}
              onFocus={() => setActive(d.slug)}
              aria-label={`${d.name}, ${d.country}`}
              aria-pressed={isActive}
              className="absolute -translate-x-1/2 -translate-y-1/2 outline-none"
              style={{ left: `${d.map.x}%`, top: `${d.map.y}%` }}
            >
              <span
                className={cn("absolute inset-0 rounded-full bg-primary/40", isActive && "animate-ping")}
              />
              <span
                className={cn(
                  "relative block size-4 rounded-full border-2 border-background bg-primary transition-transform sm:size-5",
                  isActive && "scale-150",
                )}
              />
            </button>
          );
        })}
      </div>

      <motion.div
        key={current.slug}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong relative mt-6 flex flex-col gap-5 rounded-3xl p-4 sm:flex-row sm:items-center sm:p-5"
      >
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl sm:w-44">
          <ArtImage
            src={current.image}
            seed={current.art.seed}
            variant={current.art.variant}
            alt={current.name}
          />
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default">{current.coordinates}</Badge>
            <span className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              {current.region} · {current.year}
            </span>
          </div>
          <p className="font-display text-2xl font-bold sm:text-3xl">
            {current.name}, {current.country}
          </p>
          <p className="text-sm text-muted-foreground">{current.tagline}</p>
          <p className="flex flex-wrap items-center gap-4 text-xs font-semibold text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5 text-primary" /> {current.days} days
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="size-3.5 text-primary" /> Best: {current.bestSeason}
            </span>
          </p>
        </div>

        <Link
          href={`/travel/${current.slug}`}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
        >
          Read the journey <ArrowUpRight className="size-4" />
        </Link>
      </motion.div>
    </div>
  );
}
