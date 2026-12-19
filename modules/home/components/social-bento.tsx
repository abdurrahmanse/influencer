import { ArrowUpRight, Heart, MessageCircle, Play } from "lucide-react";
import Link from "next/link";
import { homeSections, socialHighlights } from "@/data/home";
import { socials } from "@/data/site";
import { CreatorAvatar } from "@/shared/components/creator-avatar";
import { formatCompact } from "@/shared/lib/format";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Container, Section } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";
import { socialIcons } from "@/shared/ui/social-icons";

const bentoSpans = [
  "lg:col-span-6 lg:row-span-2 min-h-[24rem]",
  "lg:col-span-6 min-h-[14rem]",
  "lg:col-span-3 min-h-[15rem]",
  "lg:col-span-3 min-h-[15rem]",
] as const;

export function SocialBento() {
  const section = homeSections.socialBento;
  return (
    <Section className="pt-8">
      <Container>
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
          action={
            <Button asChild variant="glass">
              <Link href={section.ctaHref}>
                {section.ctaLabel} <ArrowUpRight />
              </Link>
            </Button>
          }
        />

        <div className="grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
          {socialHighlights.map((item, i) => {
            const Icon = socialIcons[item.platform];
            const social = socials.find((s) => s.id === item.platform)!;
            return (
              <Reveal key={item.title} delay={i * 0.08} className={bentoSpans[i]}>
                <Link
                  href={item.href}
                  data-cursor="view"
                  className="glass group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] p-6 text-white"
                >
                  <ArtImage
                    src={item.image}
                    seed={item.platform}
                    variant="abstract"
                    alt={item.title}
                    className="transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/30" />

                  <div className="relative flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <CreatorAvatar size="sm" className="ring-2 ring-white/30" />
                      <div>
                        <p className="text-sm font-semibold leading-none">{social.label}</p>
                        <p className="mt-1 text-xs text-white/75">
                          {formatCompact(social.followers)} followers
                        </p>
                      </div>
                    </div>
                    <span className="glass grid size-9 place-items-center rounded-full text-white transition-colors group-hover:bg-primary">
                      <Icon className="size-4" />
                    </span>
                  </div>

                  <div className="relative mt-auto space-y-2.5 pt-8">
                    <Badge variant="glass" className="text-white">
                      {item.tag}
                    </Badge>
                    <h3
                      className={
                        i === 0
                          ? "font-display text-3xl leading-tight font-medium sm:text-4xl"
                          : "font-display text-xl leading-snug font-medium"
                      }
                    >
                      {item.title}
                    </h3>
                    <div className="flex items-center justify-between pt-2 text-xs text-white/75">
                      <span className="flex items-center gap-1.5">
                        {item.platform === "youtube" ? (
                          <Play className="size-3.5 text-brand-2" />
                        ) : item.platform === "instagram" ? (
                          <Heart className="size-3.5 text-brand-2" />
                        ) : (
                          <MessageCircle className="size-3.5 text-brand-2" />
                        )}
                        {item.metric}
                      </span>
                      <ArrowUpRight className="size-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
