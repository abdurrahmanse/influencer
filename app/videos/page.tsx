import type { Metadata } from "next";
import { VideoGrid } from "@/modules/videos/components/video-grid";
import { Container, Section } from "@/shared/ui/container";
import { PageHero } from "@/shared/ui/page-hero";

export const metadata: Metadata = {
  title: "Films",
  description: "Cinematic travel films, vlogs, food stories and filmmaking guides.",
};

export default function VideosPage() {
  return (
    <>
      <PageHero
        eyebrow="Films"
        title="Every frame, a small adventure."
        description="Over 400 films across YouTube and Facebook. Filter by mood, press play, get lost."
      />
      <Section className="pt-8">
        <Container>
          <VideoGrid />
        </Container>
      </Section>
    </>
  );
}
