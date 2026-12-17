"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { blogPage, postCategories, posts } from "@/data/blog";
import { SearchInput } from "@/shared/components/search-input";
import { EmptyState } from "@/shared/ui/empty-state";
import { FilterTabs } from "@/shared/ui/filter-tabs";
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
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder={blogPage.searchPlaceholder}
          ariaLabel={blogPage.searchPlaceholder}
          className="min-w-60"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={blogPage.emptyState.title}
          description={blogPage.emptyState.description}
          actionLabel={blogPage.emptyState.actionLabel}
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
