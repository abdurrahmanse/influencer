import type { Metadata } from "next";
import { blogPage } from "@/data/blog";
import { BlogList } from "@/modules/blog/components/blog-list";
import { Container, Section } from "@/shared/ui/container";
import { PageHero } from "@/shared/ui/page-hero";

export const metadata: Metadata = blogPage.metadata;

export default function BlogPage() {
  return (
    <>
      <PageHero
        variant="magazine"
        eyebrow={blogPage.hero.eyebrow}
        title={blogPage.hero.title}
        description={blogPage.hero.description}
        image={blogPage.hero.image}
        metaTag={blogPage.hero.metaTag}
      />
      <Section className="pt-8">
        <Container>
          <BlogList />
        </Container>
      </Section>
    </>
  );
}
