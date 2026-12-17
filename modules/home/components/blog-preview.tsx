"use client";

import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { posts } from "@/data/blog";
import { homeSections } from "@/data/home";
import { cn } from "@/shared/lib/cn";
import { formatDate, minutesToRead } from "@/shared/lib/format";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Container, Section } from "@/shared/ui/container";
import { SectionHeading } from "@/shared/ui/section-heading";

const previewPosts = posts.slice(0, 4);

/** Kinfolk-style interactive index: hovering a headline cross-fades the sticky editorial cover. */
export function BlogPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePost = previewPosts[activeIndex] ?? previewPosts[0];
  const section = homeSections.blogPreview;

  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
          action={
            <Button asChild variant="outline">
              <Link href={section.ctaHref}>
                {section.ctaLabel} <ArrowRight />
              </Link>
            </Button>
          }
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Sticky Left Cover Preview */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <Link
              href={`/blog/${activePost.slug}`}
              data-cursor="view"
              className="glass group relative block aspect-[4/5] overflow-hidden rounded-[2.25rem]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePost.slug}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <ArtImage
                    src={activePost.image}
                    seed={activePost.art.seed}
                    variant={activePost.art.variant}
                    alt={activePost.title}
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <Badge variant="glass" className="mb-3 text-white">
                  {activePost.category}
                </Badge>
                <h3 className="font-display text-3xl leading-tight font-medium">{activePost.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-white/75">{activePost.excerpt}</p>
              </div>
            </Link>
          </div>

          {/* Numbered Editorial Index */}
          <div className="divide-y border-y lg:col-span-7">
            {previewPosts.map((post, i) => {
              const active = i === activeIndex;
              return (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  data-cursor="view"
                  className={cn(
                    "group flex items-start justify-between gap-6 py-7 transition-colors",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <div className="flex gap-5 sm:gap-8">
                    <span
                      className={cn(
                        "font-display text-3xl font-medium transition-colors sm:text-4xl",
                        active ? "text-primary" : "text-subtle",
                      )}
                    >
                      0{i + 1}
                    </span>
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                        <Badge variant={active ? "default" : "glass"}>{post.category}</Badge>
                        <time dateTime={post.date} className="text-muted-foreground">
                          {formatDate(post.date)}
                        </time>
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="size-3.5" /> {minutesToRead(post.body)} min
                        </span>
                      </div>
                      <h3 className="font-display text-2xl leading-snug font-medium text-balance sm:text-3xl">
                        {post.title}
                      </h3>
                      <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "mt-2 grid size-11 shrink-0 place-items-center rounded-full border transition-all",
                      active
                        ? "border-primary bg-primary text-primary-foreground rotate-0"
                        : "border-border text-muted-foreground group-hover:border-primary",
                    )}
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
