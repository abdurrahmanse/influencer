import { Compass, Eye, Film, Users } from "lucide-react";
import { headlineStats, socials } from "@/data/site";
import { SocialLinks } from "@/shared/components/social-links";
import { formatCompact } from "@/shared/lib/format";
import { Badge } from "@/shared/ui/badge";
import { Container, Section } from "@/shared/ui/container";
import { Counter } from "@/shared/ui/counter";
import { Reveal } from "@/shared/ui/reveal";
import { SpotlightCard } from "@/shared/ui/spotlight-card";

const icons = [Users, Compass, Film, Eye] as const;

export function StatsSection() {
  const [leadStat, ...otherStats] = headlineStats;
  const maxFollowers = socials[0].followers;

  return (
    <Section id="featured" className="pt-24">
      <Container>
        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal variant="scale" className="lg:col-span-6">
            <SpotlightCard strong className="flex h-full flex-col justify-between gap-8 border-gradient p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Badge variant="default" className="mb-4">
                    Verified Reach
                  </Badge>
                  <p className="text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase">
                    {leadStat.label}
                  </p>
                  <p className="text-gradient mt-2 font-display text-6xl font-semibold tracking-tighter sm:text-7xl">
                    <Counter
                      value={leadStat.value}
                      suffix={leadStat.suffix}
                      decimals={"decimals" in leadStat ? leadStat.decimals : 0}
                    />
                  </p>
                </div>
                <span className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary">
                  <Users className="size-6" />
                </span>
              </div>

              <div className="space-y-2.5 border-t pt-5">
                {socials.map((s) => (
                  <div key={s.id} className="grid grid-cols-[5.5rem_1fr_3.5rem] items-center gap-3 text-xs">
                    <span className="font-semibold text-muted-foreground">{s.label}</span>
                    <div className="h-2 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary via-brand-2 to-brand-3"
                        style={{ width: `${Math.round((s.followers / maxFollowers) * 100)}%` }}
                      />
                    </div>
                    <span className="text-right font-semibold">{formatCompact(s.followers)}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-3 lg:col-span-6">
            {otherStats.map((stat, i) => {
              const Icon = icons[i + 1];
              return (
                <Reveal key={stat.label} delay={(i + 1) * 0.08} variant="scale">
                  <SpotlightCard className="flex h-full flex-col justify-between gap-10 p-7">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                        {stat.label}
                      </p>
                      <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="size-4" />
                      </span>
                    </div>
                    <p className="text-gradient font-display text-5xl font-semibold tracking-tighter sm:text-6xl">
                      <Counter
                        value={stat.value}
                        suffix={stat.suffix}
                        decimals={"decimals" in stat && typeof stat.decimals === "number" ? stat.decimals : 0}
                      />
                    </p>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.2} className="mt-5">
          <SocialLinks variant="bar" />
        </Reveal>
      </Container>
    </Section>
  );
}
