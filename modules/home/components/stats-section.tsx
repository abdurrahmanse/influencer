import { headlineStats, socials } from "@/shared/config/site";
import { formatCompact } from "@/shared/lib/format";
import { Card } from "@/shared/ui/card";
import { Container, Section } from "@/shared/ui/container";
import { Counter } from "@/shared/ui/counter";
import { Reveal } from "@/shared/ui/reveal";
import { socialIcons } from "@/shared/ui/social-icons";
import { TiltCard } from "@/shared/ui/tilt-card";

export function StatsSection() {
  return (
    <Section id="featured" className="pt-32">
      <Container>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {headlineStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1} variant="scale">
              <TiltCard>
                <Card className="h-full justify-between gap-10 p-8">
                  <p className="text-xs font-bold tracking-[0.22em] text-muted-foreground uppercase">{stat.label}</p>
                  <p className="text-gradient font-display text-6xl font-medium tracking-tighter sm:text-7xl">
                    <Counter
                      value={stat.value}
                      suffix={stat.suffix}
                      decimals={"decimals" in stat ? stat.decimals : 0}
                    />
                  </p>
                </Card>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-5">
          <Card className="flex flex-col items-stretch divide-y sm:flex-row sm:divide-x sm:divide-y-0">
            {socials.map((s) => {
              const Icon = socialIcons[s.id];
              return (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-1 items-center gap-4 p-6 transition-colors first:rounded-t-3xl last:rounded-b-3xl hover:bg-primary/10 sm:first:rounded-l-3xl sm:first:rounded-tr-none sm:last:rounded-r-3xl sm:last:rounded-bl-none"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary transition-transform group-hover:scale-110">
                    <Icon className="size-6" />
                  </span>
                  <span>
                    <span className="block font-display text-2xl leading-none font-medium">{formatCompact(s.followers)}</span>
                    <span className="text-sm text-muted-foreground">{s.label} followers</span>
                  </span>
                </a>
              );
            })}
          </Card>
        </Reveal>
      </Container>
    </Section>
  );
}
