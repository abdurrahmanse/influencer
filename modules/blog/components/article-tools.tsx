"use client";

import { Bookmark, Check, Copy, List } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { useIsClient } from "usehooks-ts";
import { site } from "@/shared/config/site";
import { artDataUri } from "@/shared/lib/art";
import { cn } from "@/shared/lib/cn";
import { useBookmarksStore } from "@/shared/store/bookmarks-store";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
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
  const [copied, setCopied] = useState(false);
  const isClient = useIsClient();
  const { postSlugs, togglePost } = useBookmarksStore();
  const saved = isClient && postSlugs.includes(slug);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setReadPct(Math.round(latest * 100));
  });

  const headings = body
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => line.replace("## ", "").trim());

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Story link copied!");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy link.");
    }
  };

  return (
    <div className="mb-10 space-y-6">
      <Card className="gap-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar className="size-10">
              <AvatarImage
                src={artDataUri({ seed: "aria-portrait", variant: "portrait", width: 120, height: 120 })}
                alt={site.name}
              />
              <AvatarFallback>AN</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold">{site.name}</p>
              <p className="text-xs text-muted-foreground">Reading progress · {readPct}%</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={saved ? "default" : "glass"}
              size="sm"
              onClick={() => {
                togglePost(slug);
                toast(saved ? "Removed from saved stories" : "Story saved to your board", {
                  description: title,
                });
              }}
            >
              <Bookmark className={cn(saved && "fill-current")} />
              {saved ? "Saved" : "Save"}
            </Button>
            <Button variant="outline" size="sm" onClick={handleShare}>
              {copied ? <Check /> : <Copy />}
              {copied ? "Copied" : "Share"}
            </Button>
          </div>
        </div>
        <Progress value={readPct} aria-label="Article reading progress" />
      </Card>

      {headings.length > 0 && (
        <Card className="gap-3 p-5">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-primary uppercase">
            <List className="size-3.5" /> In this story
          </p>
          <ul className="flex flex-wrap gap-2">
            {headings.map((h, i) => (
              <li
                key={h}
                className="rounded-full border px-3.5 py-1 text-xs font-medium text-muted-foreground"
              >
                0{i + 1}. {h}
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">
            Looking for gear mentioned?{" "}
            <Link href="/gear" className="font-semibold text-primary hover:underline">
              Inspect the 35L Pack →
            </Link>
          </p>
        </Card>
      )}
    </div>
  );
}
