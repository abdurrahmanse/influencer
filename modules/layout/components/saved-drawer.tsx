"use client";

import { Bookmark, BookOpen, Film, Sparkles, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useIsClient } from "usehooks-ts";
import { posts } from "@/modules/blog/data";
import { looks } from "@/modules/lookbook/data";
import { videos } from "@/modules/videos/data";
import { useBookmarksStore } from "@/shared/store/bookmarks-store";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { FilterTabs } from "@/shared/ui/filter-tabs";
import { ScrollArea } from "@/shared/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/ui/sheet";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";

export function SavedDrawer() {
  const isClient = useIsClient();
  const [tab, setTab] = useState("films");
  const { videoSlugs, postSlugs, lookIds, toggleVideo, togglePost, toggleLook, clearAll } =
    useBookmarksStore();

  const savedVideos = videos.filter((v) => videoSlugs.includes(v.slug));
  const savedPosts = posts.filter((p) => postSlugs.includes(p.slug));
  const savedLooks = looks.filter((l) => lookIds.includes(l.id));
  const total = isClient ? savedVideos.length + savedPosts.length + savedLooks.length : 0;

  return (
    <Sheet>
      <Tooltip>
        <TooltipTrigger asChild>
          <SheetTrigger
            aria-label="Open saved collection"
            className="glass relative grid size-11 place-items-center rounded-full outline-none transition-transform hover:scale-105 focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <Bookmark className="size-5" />
            {total > 0 && (
              <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {total}
              </span>
            )}
          </SheetTrigger>
        </TooltipTrigger>
        <TooltipContent>Saved collection</TooltipContent>
      </Tooltip>

      <SheetContent side="right" className="gap-0 p-0">
        <SheetHeader className="border-b pr-14">
          <Badge variant="default" className="w-fit">
            <Bookmark /> Saved
          </Badge>
          <SheetTitle>Your Curated Board</SheetTitle>
          <SheetDescription>
            Films, field notes and editorial looks you bookmarked for later.
          </SheetDescription>
        </SheetHeader>

        <div className="px-6 pt-4">
          <FilterTabs
            value={tab}
            onValueChange={setTab}
            options={[
              { value: "films", label: `Films (${savedVideos.length})` },
              { value: "stories", label: `Journal (${savedPosts.length})` },
              { value: "looks", label: `Looks (${savedLooks.length})` },
            ]}
          />
        </div>

        <ScrollArea className="flex-1 px-6 py-4">
          {tab === "films" && (
            <div className="space-y-3">
              {savedVideos.length === 0 ? (
                <p className="py-12 text-center text-sm text-muted-foreground">
                  No films saved yet. Tap the bookmark icon on any film card.
                </p>
              ) : (
                savedVideos.map((v) => (
                  <div key={v.slug} className="glass flex items-center justify-between gap-3 rounded-2xl p-3.5">
                    <Link href="/videos" className="min-w-0 flex-1 hover:text-primary">
                      <p className="flex items-center gap-1.5 text-[11px] font-bold text-primary uppercase">
                        <Film className="size-3" /> {v.category}
                      </p>
                      <p className="truncate font-semibold">{v.title}</p>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleVideo(v.slug)}
                      aria-label={`Remove ${v.title}`}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === "stories" && (
            <div className="space-y-3">
              {savedPosts.length === 0 ? (
                <p className="py-12 text-center text-sm text-muted-foreground">
                  No journal stories saved yet.
                </p>
              ) : (
                savedPosts.map((p) => (
                  <div key={p.slug} className="glass flex items-center justify-between gap-3 rounded-2xl p-3.5">
                    <Link href={`/blog/${p.slug}`} className="min-w-0 flex-1 hover:text-primary">
                      <p className="flex items-center gap-1.5 text-[11px] font-bold text-primary uppercase">
                        <BookOpen className="size-3" /> {p.category}
                      </p>
                      <p className="truncate font-semibold">{p.title}</p>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => togglePost(p.slug)}
                      aria-label={`Remove ${p.title}`}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === "looks" && (
            <div className="space-y-3">
              {savedLooks.length === 0 ? (
                <p className="py-12 text-center text-sm text-muted-foreground">
                  No looks saved yet. Explore the Lookbook to save outfits.
                </p>
              ) : (
                savedLooks.map((l) => (
                  <div key={l.id} className="glass flex items-center justify-between gap-3 rounded-2xl p-3.5">
                    <Link href="/lookbook" className="min-w-0 flex-1 hover:text-primary">
                      <p className="flex items-center gap-1.5 text-[11px] font-bold text-primary uppercase">
                        <Sparkles className="size-3" /> {l.season}
                      </p>
                      <p className="truncate font-semibold">{l.title}</p>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleLook(l.id)}
                      aria-label={`Remove ${l.title}`}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          )}
        </ScrollArea>

        {total > 0 && (
          <SheetFooter className="border-t">
            <Button variant="outline" size="sm" onClick={clearAll}>
              <Trash2 /> Clear all saved items
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
