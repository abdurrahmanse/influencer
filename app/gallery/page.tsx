import type { Metadata } from "next";
import { MasonryGallery } from "@/modules/gallery/components/masonry-gallery";
import { Container, Section } from "@/shared/ui/container";
import { PageHero } from "@/shared/ui/page-hero";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A curated wall of frames from sixty-three countries.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Frames I couldn't leave behind."
        description="A curated wall from the road. Tap any frame to open it full-screen."
      />
      <Section className="pt-8">
        <Container>
          <MasonryGallery />
        </Container>
      </Section>
    </>
  );
}
