import { Calendar, Clock, Compass, MapPin } from "lucide-react";
import { travelPage, type Destination } from "@/data/travel";
import { CopyButton } from "@/shared/components/copy-button";
import { InfoTile } from "@/shared/components/info-tile";
import { Timeline } from "@/shared/components/timeline";
import { Container, Section } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/reveal";

export function DestinationStory({ destination }: { destination: Destination }) {
  const facts = [
    { icon: Calendar, label: "Best season", value: destination.bestSeason },
    { icon: Clock, label: "Duration", value: `${destination.days} days` },
    { icon: Compass, label: "Region", value: destination.region },
    { icon: MapPin, label: "Filmed", value: String(destination.year) },
  ];

  const itineraryItems = destination.itinerary.map((step) => ({
    eyebrow: step.day,
    title: step.title,
    description: step.text,
  }));

  const itineraryMarkdown = [
    `# ${destination.name}, ${destination.country} (${destination.days} Days)`,
    `Best season: ${destination.bestSeason} · Coordinates: ${destination.coordinates}`,
    "",
    ...destination.itinerary.map((s) => `## ${s.day} — ${s.title}\n${s.text}`),
  ].join("\n\n");

  return (
    <Section className="pt-12">
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.08}>
              <InfoTile icon={f.icon} label={f.label} value={f.value} />
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Reveal>
              <h2 className="font-display text-4xl font-medium tracking-tight">
                {travelPage.detail.storyHeading}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{destination.summary}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="mt-12 mb-5 text-xs font-bold tracking-[0.25em] text-primary uppercase">
                {travelPage.detail.highlightsHeading}
              </h3>
              <ul className="space-y-3">
                {destination.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3">
                    <span className="size-2 rounded-full bg-gradient-to-r from-primary to-brand-2" />
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-4xl font-medium tracking-tight">
                {travelPage.detail.itineraryHeading}
              </h2>
              <CopyButton
                variant="outline"
                size="sm"
                text={itineraryMarkdown}
                label="Copy itinerary"
                copiedLabel="Copied"
                toastTitle="Itinerary copied as Markdown!"
                toastDescription={`${destination.name}, ${destination.country}`}
              />
            </div>
            <Timeline items={itineraryItems} variant="compact" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
