import type { Metadata } from "next";
import { galleryPage } from "@/data/gallery";
import { MasonryGallery } from "@/modules/gallery/components/masonry-gallery";
import { Container, Section } from "@/shared/ui/container";
import { PageHero } from "@/shared/ui/page-hero";

export const metadata: Metadata = galleryPage.metadata;

export default function GalleryPage() {
  return (
    <>
      <PageHero
        variant="magazine"
        eyebrow={galleryPage.hero.eyebrow}
        title={galleryPage.hero.title}
        description={galleryPage.hero.description}
        image={galleryPage.hero.image}
        metaTag={galleryPage.hero.metaTag}
      />
      <Section className="pt-8">
        <Container>
          <MasonryGallery />
        </Container>
      </Section>
    </>
  );
}
