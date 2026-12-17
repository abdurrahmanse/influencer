"use client";

import { ArrowUpDown, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { FilterTabs } from "@/shared/ui/filter-tabs";
import { Input } from "@/shared/ui/input";
import { videoCategories, videos } from "../data";
import { VideoCard } from "./video-card";

export function VideoGrid() {
  const [category, setCategory] = useState<string>("All");
  const [platform, setPlatform] = useState<"all" | "youtube" | "facebook">("all");
  const [sortBy, setSortBy] = useState<"latest" | "views">("latest");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = videos
    .filter((v) => category === "All" || v.category === category)
    .filter((v) => platform === "all" || v.platform === platform)
    .filter((v) => !q || v.title.toLowerCase().includes(q) || v.description.toLowerCase().includes(q))
    .sort((a, b) => (sortBy === "views" ? b.views - a.views : b.date.localeCompare(a.date)));

  const resetAll = () => {
    setCategory("All");
    setPlatform("all");
    setQuery("");
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterTabs
          options={videoCategories.map((c) => ({ value: c, label: c }))}
          value={category}
          onValueChange={setCategory}
        />

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-56 flex-1 sm:flex-initial">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-subtle" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search films…"
              aria-label="Search films"
              className="h-11 rounded-full pl-10"
            />
          </div>

          <div className="glass inline-flex rounded-full p-1">
            {(["all", "youtube", "facebook"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlatform(p)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                  platform === p ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <Button
            variant="glass"
            size="sm"
            className="h-11 px-4"
            onClick={() => setSortBy((s) => (s === "latest" ? "views" : "latest"))}
          >
            <ArrowUpDown />
            {sortBy === "latest" ? "Latest" : "Most viewed"}
          </Button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching films"
          description="Try clearing your search query or switching to another category."
          actionLabel="Reset filters"
          onAction={resetAll}
        />
      ) : (
        <motion.div layout className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((video) => (
              <motion.div
                key={video.slug}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
              >
                <VideoCard video={video} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
