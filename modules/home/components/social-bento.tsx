import { ArrowUpRight, Heart, MessageCircle, Play } from "lucide-react";
import Link from "next/link";
import { site, socials } from "@/shared/config/site";
import { artDataUri } from "@/shared/lib/art";
import { formatCompact } from "@/shared/lib/format";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Container, Section } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";
import { socialIcons } from "@/shared/ui/social-icons";

const highlights = [
  {
    platform: "youtube" as const,
    tag: "Sunday Premiere",
    title: "24 Hours Alone in the Sahara hit 4.8M views",
    metric: "4.8M views · 198K likes",
    href: "/videos",
  },
  {
    platform: "instagram" as const,
    tag: "Editorial Reel",
    title: "Behind the scenes of Desert Couture in Erg Chebbi",
    metric: "840K plays · 64K saves",
    href: "/lookbook",
  },
  {
    platform: "facebook" as const,
    tag: "Food Series",
    title: "Street Food of Old Dhaka crossed 110K shares",
    metric: "3.1M views · 110K shares",
    href: "/videos",
  },
  {
    platform: "tiktok" as const,
    tag: "Gear Breakdown",
    title: "How everything fits in one 35L backpack",
    metric: "1.9M views · 42K bookmarks",
    href: "/gear",
  },
] as const;

export function SocialBento() {
  return (
    <Section className="pt-8">
      <Container>
        <SectionHeading
          eyebrow="Creator Pulse"
          title="Live across four channels"
          description="Daily behind-the-scenes dispatches, vertical reels and Sunday long-form premieres."
          action={
            <Button asChild variant="glass">
              <Link href="/links">
                Open Link Hub <ArrowUpRight />
              </Link>
            </Button>
          }
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, i) => {
            const Icon = socialIcons[item.platform];
            const social = socials.find((s) => s.id === item.platform)!;
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <Link href={item.href} className="group block h-full">
                  <Card className="h-full justify-between gap-6 p-6 transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-10 ring-2 ring-primary/25">
                          <AvatarImage
                            src={artDataUri({ seed: "aria-portrait", variant: "portrait", width: 120, height: 120 })}
                            alt={site.name}
                          />
                          <AvatarFallback>AN</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-semibold leading-none">{social.label}</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {formatCompact(social.followers)} followers
                          </p>
                        </div>
                      </div>
                      <span className="grid size-9 place-items-center rounded-full bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="size-4" />
                      </span>
                    </div>

                    <div className="space-y-3">
                      <Badge variant="glass">{item.tag}</Badge>
                      <h3 className="font-display text-xl leading-snug font-medium transition-colors group-hover:text-primary">
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between border-t pt-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        {item.platform === "youtube" ? (
                          <Play className="size-3.5 text-primary" />
                        ) : item.platform === "instagram" ? (
                          <Heart className="size-3.5 text-primary" />
                        ) : (
                          <MessageCircle className="size-3.5 text-primary" />
                        )}
                        {item.metric}
                      </span>
                      <ArrowUpRight className="size-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </div>
                  </Card>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
