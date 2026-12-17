"use client";

import {
  ArrowUpRight,
  Backpack,
  BookOpen,
  Check,
  Copy,
  Handshake,
  Map,
  Play,
  Send,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { NewsletterForm } from "@/modules/newsletter/components/newsletter-form";
import { videos } from "@/modules/videos/data";
import { site, socials } from "@/shared/config/site";
import { artDataUri } from "@/shared/lib/art";
import { formatCompact } from "@/shared/lib/format";
import { ArtImage } from "@/shared/ui/art-image";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Container } from "@/shared/ui/container";
import { socialIcons } from "@/shared/ui/social-icons";

const quickLinks = [
  { href: "/videos", label: "Watch Latest Films", sub: "412+ stories in 4K", icon: Play },
  { href: "/lookbook", label: "Editorial Lookbook", sub: "6 fashion & travel capsules", icon: Sparkles },
  { href: "/travel", label: "Interactive World Atlas", sub: "Itineraries from 63 countries", icon: Map },
  { href: "/gear", label: "My 35L Filmmaking Kit", sub: "Cameras, mics & carry-on setup", icon: Backpack },
  { href: "/blog", label: "Field Journal", sub: "Long-form essays & travel notes", icon: BookOpen },
  { href: "/collab", label: "Media Kit & Brand Collabs", sub: "5.1M reach · 2027 bookings open", icon: Handshake },
  { href: "/contact", label: "Direct Booking Inquiry", sub: "Replies within 48 hours", icon: Send },
] as const;

export function BioHub() {
  const [copied, setCopied] = useState(false);
  const latest = videos[0];

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Bio link copied!");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy link.");
    }
  };

  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44">
      <div className="bg-aurora pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative max-w-xl">
        <div className="flex flex-col items-center text-center">
          <Avatar className="size-24 ring-4 ring-primary/30 shadow-2xl">
            <AvatarImage
              src={artDataUri({ seed: "aria-portrait", variant: "portrait", width: 240, height: 240 })}
              alt={site.name}
            />
            <AvatarFallback>AN</AvatarFallback>
          </Avatar>

          <Badge variant="glass" className="mt-5 gap-2">
            <span className="size-2 rounded-full bg-brand-4" />
            {site.handle} · {site.location}
          </Badge>

          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl">
            {site.name}
          </h1>
          <p className="mt-2 max-w-md text-muted-foreground">
            Travel filmmaker, editorial model &amp; storyteller. New film every Sunday.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {socials.map((s) => {
              const Icon = socialIcons[s.id];
              return (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5"
                >
                  <Icon className="size-3.5 text-primary" />
                  {formatCompact(s.followers)}
                </a>
              );
            })}
            <Button variant="glass" size="sm" onClick={handleShare}>
              {copied ? <Check /> : <Copy />}
              {copied ? "Copied" : "Share"}
            </Button>
          </div>
        </div>

        {/* Featured Film Spotlight */}
        <Link href="/videos" className="group mt-10 block">
          <Card variant="strong" className="overflow-hidden border-gradient p-2">
            <div className="relative aspect-video overflow-hidden rounded-2xl">
              <ArtImage seed={latest.art.seed} variant={latest.art.variant} alt={latest.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <Badge variant="glass" className="absolute top-3 left-3 text-white">
                <Play className="fill-current" /> New Release
              </Badge>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="font-display text-xl font-medium">{latest.title}</p>
                <p className="text-xs text-white/75">
                  {formatCompact(latest.views)} views · {latest.duration}
                </p>
              </div>
            </div>
          </Card>
        </Link>

        {/* Link Stack */}
        <div className="mt-6 space-y-3">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="glass group flex items-center justify-between gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50"
              >
                <div className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <p className="font-semibold">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.sub}</p>
                  </div>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </Link>
            );
          })}
        </div>

        {/* Inline Newsletter */}
        <Card variant="strong" className="mt-8 gap-4 p-6 text-center">
          <h2 className="font-display text-2xl font-medium">Postcards from the road</h2>
          <p className="text-sm text-muted-foreground">
            Join 140,000+ readers getting one monthly dispatch.
          </p>
          <NewsletterForm />
        </Card>
      </Container>
    </section>
  );
}
