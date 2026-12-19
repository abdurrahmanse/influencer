import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { destinations, getDestination, travelPage } from "@/data/travel";
import { DestinationCard } from "@/modules/travel/components/destination-card";
import { DestinationHero } from "@/modules/travel/components/destination-hero";
import { DestinationStory } from "@/modules/travel/components/destination-story";
import { PagerNav } from "@/shared/components/pager-nav";
import { Container, Section } from "@/shared/ui/container";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/travel/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) return {};
  return {
    title: `${d.name}, ${d.country}`,
    description: d.summary,
    openGraph: {
      title: `${d.name}, ${d.country}`,
      description: d.summary,
      images: d.image ? [d.image] : undefined,
    },
  };
}

export default async function DestinationPage({ params }: PageProps<"/travel/[slug]">) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) notFound();

  const idx = destinations.findIndex((d) => d.slug === destination.slug);
  const prevDest = idx > 0 ? destinations[idx - 1] : undefined;
  const nextDest = idx >= 0 && idx < destinations.length - 1 ? destinations[idx + 1] : undefined;
  const related = destinations.filter((d) => d.slug !== destination.slug).slice(0, 3);

  return (
    <>
      <DestinationHero destination={destination} />
      <DestinationStory destination={destination} />
      <Container className="pb-16">
        <PagerNav
          prev={
            prevDest && {
              href: `/travel/${prevDest.slug}`,
              label: "Previous journey",
              title: `${prevDest.name}, ${prevDest.country}`,
            }
          }
          next={
            nextDest && {
              href: `/travel/${nextDest.slug}`,
              label: "Next journey",
              title: `${nextDest.name}, ${nextDest.country}`,
            }
          }
        />
      </Container>
      <Section className="pt-0">
        <Container>
          <h2 className="mb-10 font-display text-4xl font-medium tracking-tight">
            {travelPage.detail.relatedHeading}
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((d) => (
              <DestinationCard key={d.slug} destination={d} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
