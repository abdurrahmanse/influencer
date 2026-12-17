import type { Metadata } from "next";
import { BlogList } from "@/modules/blog/components/blog-list";
import { Container, Section } from "@/shared/ui/container";
import { PageHero } from "@/shared/ui/page-hero";

export const metadata: Metadata = {
  title: "Journal",
  description: "Field notes, gear, guides and honest creator life.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="The journal"
        title="Slow stories for fast-moving lives."
        description="Field notes from the road, the gear that survives it, and the honest side of creating for a living."
      />
      <Section className="pt-8">
        <Container>
          <BlogList />
        </Container>
      </Section>
    </>
  );
}
