import { ArrowLeft, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPage, getPost, posts } from "@/data/blog";
import { site } from "@/data/site";
import { ArticleTools } from "@/modules/blog/components/article-tools";
import { PostBody } from "@/modules/blog/components/post-body";
import { PostCard } from "@/modules/blog/components/post-card";
import { NewsletterForm } from "@/modules/newsletter/components/newsletter-form";
import { JsonLd } from "@/shared/components/json-ld";
import { PagerNav } from "@/shared/components/pager-nav";
import { formatDate, minutesToRead } from "@/shared/lib/format";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Container, Section } from "@/shared/ui/container";
import { Separator } from "@/shared/ui/separator";
import { SplitHeading } from "@/shared/ui/split-heading";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const idx = posts.findIndex((p) => p.slug === post.slug);
  const prevPost = idx > 0 ? posts[idx - 1] : undefined;
  const nextPost = idx >= 0 && idx < posts.length - 1 ? posts[idx + 1] : undefined;
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: site.name },
    image: post.image ? `${site.url}${post.image}` : undefined,
  };

  return (
    <article>
      <JsonLd data={articleSchema} />
      <header className="relative overflow-hidden pt-40 pb-12 sm:pt-48">
        <div className="bg-aurora pointer-events-none absolute inset-0 opacity-40" />
        <Container className="relative max-w-4xl">
          <Button asChild variant="glass" size="sm" className="mb-8">
            <Link href="/blog">
              <ArrowLeft /> {blogPage.article.backLabel}
            </Link>
          </Button>
          <div className="mb-5 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <Badge>{post.category}</Badge>
            <time dateTime={post.date}>{formatDate(post.date, "MMMM d, yyyy")}</time>
            <span className="flex items-center gap-1.5">
              <Clock className="size-4" /> {minutesToRead(post.body)} min read
            </span>
          </div>
          <SplitHeading
            as="h1"
            trigger="mount"
            text={post.title}
            className="font-display text-[clamp(2.6rem,6vw,5rem)] leading-[1.02] font-medium tracking-tighter text-balance"
          />
          <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{post.excerpt}</p>
          <p className="mt-6 text-sm text-muted-foreground">
            By <span className="font-semibold text-foreground">{site.name}</span>
          </p>
        </Container>
      </header>

      <Container className="max-w-5xl">
        <div className="glass relative aspect-[21/9] overflow-hidden rounded-[2rem]">
          <ArtImage
            src={post.image}
            seed={post.art.seed}
            variant={post.art.variant}
            alt={post.title}
            width={1400}
            height={600}
            priority
          />
        </div>
      </Container>

      <Container className="max-w-3xl py-16">
        <ArticleTools slug={post.slug} title={post.title} body={post.body} />
        <PostBody markdown={post.body} />
        <Separator className="my-14" />
        <PagerNav
          prev={
            prevPost && { href: `/blog/${prevPost.slug}`, label: "Previous story", title: prevPost.title }
          }
          next={nextPost && { href: `/blog/${nextPost.slug}`, label: "Next story", title: nextPost.title }}
          className="mb-12"
        />
        <Card variant="strong" className="gap-4 p-8">
          <h2 className="font-display text-3xl font-medium">{blogPage.article.newsletterHeading}</h2>
          <p className="text-muted-foreground">{blogPage.article.newsletterDescription}</p>
          <NewsletterForm />
        </Card>
      </Container>

      <Section className="pt-0">
        <Container>
          <h2 className="mb-10 font-display text-4xl font-medium tracking-tight">
            {blogPage.article.relatedHeading}
          </h2>
          <div className="grid gap-10 md:grid-cols-2">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </Section>
    </article>
  );
}
