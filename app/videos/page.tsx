import type { Metadata } from "next";
import { videosPage } from "@/data/videos";
import { VideoGrid } from "@/modules/videos/components/video-grid";
import { Container, Section } from "@/shared/ui/container";
import { PageHero } from "@/shared/ui/page-hero";

export const metadata: Metadata = videosPage.metadata;

export default function VideosPage() {
  return (
    <>
      <PageHero
        variant="cinema"
        eyebrow={videosPage.hero.eyebrow}
        title={videosPage.hero.title}
        description={videosPage.hero.description}
        image={videosPage.hero.image}
        metaTag={videosPage.hero.metaTag}
        stats={videosPage.hero.stats}
      />
      <Section className="pt-8">
        <Container>
          <VideoGrid />
        </Container>
      </Section>
    </>
  );
}
