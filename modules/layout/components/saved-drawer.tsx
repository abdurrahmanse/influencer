"use client";

import { Bookmark, BookOpen, Film, Sparkles, Trash2 } from "lucide-react";
import { useState } from "react";
import { useIsClient } from "usehooks-ts";
import { posts } from "@/data/blog";
import { looks } from "@/data/lookbook";
import { videos } from "@/data/videos";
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
import { SavedItemRow } from "./saved-item-row";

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
              <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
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
                  <SavedItemRow
                    key={v.slug}
                    href="/videos"
                    eyebrow={v.category}
                    title={v.title}
                    icon={Film}
                    onRemove={() => toggleVideo(v.slug)}
                  />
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
                  <SavedItemRow
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    eyebrow={p.category}
                    title={p.title}
                    icon={BookOpen}
                    onRemove={() => togglePost(p.slug)}
                  />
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
                  <SavedItemRow
                    key={l.id}
                    href="/lookbook"
                    eyebrow={l.season}
                    title={l.title}
                    icon={Sparkles}
                    onRemove={() => toggleLook(l.id)}
                  />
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
