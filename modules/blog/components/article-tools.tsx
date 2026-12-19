"use client";

import { List } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { blogPage } from "@/data/blog";
import { site } from "@/data/site";
import { BookmarkButton } from "@/shared/components/bookmark-button";
import { CopyButton } from "@/shared/components/copy-button";
import { CreatorAvatar } from "@/shared/components/creator-avatar";
import { slugifyHeading } from "@/shared/lib/format";
import { getLenis } from "@/shared/providers/smooth-scroll-provider";
import { useBookmarksStore } from "@/shared/store/bookmarks-store";
import { Card } from "@/shared/ui/card";
import { Progress } from "@/shared/ui/progress";

type ArticleToolsProps = {
  slug: string;
  title: string;
  body: string;
};

export function ArticleTools({ slug, title, body }: ArticleToolsProps) {
  const { scrollYProgress } = useScroll();
  const [readPct, setReadPct] = useState(0);
  const { postSlugs, togglePost } = useBookmarksStore();

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setReadPct(Math.round(latest * 100));
  });

  const headings = body
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => line.replace("## ", "").trim());

  const scrollToHeading = (heading: string) => {
    const el = document.getElementById(slugifyHeading(heading));
    if (!el) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { offset: -96 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="mb-10 space-y-6">
      <Card className="gap-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <CreatorAvatar size="sm" />
            <div>
              <p className="text-sm font-semibold">{site.name}</p>
              <p className="text-xs text-muted-foreground">Reading progress · {readPct}%</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <BookmarkButton
              saved={postSlugs.includes(slug)}
              onToggle={() => togglePost(slug)}
              itemLabel={title}
              itemType="story"
            />
            <CopyButton
              variant="outline"
              size="sm"
              text={() => window.location.href}
              label="Share"
              toastTitle="Story link copied!"
            />
          </div>
        </div>
        <Progress value={readPct} aria-label="Article reading progress" />
      </Card>

      {headings.length > 0 && (
        <Card className="gap-3 p-5">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            <List className="size-3.5" /> {blogPage.article.tocHeading}
          </p>
          <ul className="flex flex-wrap gap-2">
            {headings.map((h, i) => (
              <li key={h}>
                <button
                  type="button"
                  onClick={() => scrollToHeading(h)}
                  className="rounded-full border px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-foreground"
                >
                  0{i + 1}. {h}
                </button>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">
            {blogPage.article.gearCalloutPrefix}{" "}
            <Link href="/gear" className="font-semibold text-primary hover:underline">
              {blogPage.article.gearCalloutLink}
            </Link>
          </p>
        </Card>
      )}
    </div>
  );
}
