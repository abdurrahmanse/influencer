import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PostCard } from "@/modules/blog/components/post-card";
import { posts } from "@/modules/blog/data";
import { Button } from "@/shared/ui/button";
import { Container, Section } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";

export function BlogPreview() {
  const [lead, ...rest] = posts;
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="The journal"
          title="Field notes & honest stories"
          description="Long reads on travel, filmmaking and life as a creator."
          action={
            <Button asChild variant="outline">
              <Link href="/blog">
                All stories <ArrowRight />
              </Link>
            </Button>
          }
        />
        <Reveal>
          <PostCard post={lead} featured />
        </Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {rest.slice(0, 2).map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.12}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
