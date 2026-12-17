"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { FilterTabs } from "@/shared/ui/filter-tabs";
import { postCategories, posts } from "../data";
import { PostCard } from "./post-card";

export function BlogList() {
  const [category, setCategory] = useState<string>("All");
  const filtered = category === "All" ? posts : posts.filter((p) => p.category === category);

  return (
    <div>
      <FilterTabs
        options={postCategories.map((c) => ({ value: c, label: c }))}
        value={category}
        onValueChange={setCategory}
      />
      <motion.div layout className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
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
    </div>
  );
}
