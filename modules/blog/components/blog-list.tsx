"use client";

import { Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EmptyState } from "@/shared/ui/empty-state";
import { FilterTabs } from "@/shared/ui/filter-tabs";
import { Input } from "@/shared/ui/input";
import { postCategories, posts } from "../data";
import { PostCard } from "./post-card";

export function BlogList() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filtered = posts
    .filter((p) => category === "All" || p.category === category)
    .filter((p) => !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q));

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <FilterTabs
          options={postCategories.map((c) => ({ value: c, label: c }))}
          value={category}
          onValueChange={setCategory}
        />
        <div className="relative min-w-60">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-subtle" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search journal…"
            aria-label="Search journal"
            className="h-11 rounded-full pl-10"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No stories match that search"
          description="Try a different keyword or browse all journal categories."
          actionLabel="Clear filters"
          onAction={() => {
            setCategory("All");
            setQuery("");
          }}
        />
      ) : (
        <motion.div layout className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((post) => (
              <motion.div
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4 }}
              >
                <PostCard post={post} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
