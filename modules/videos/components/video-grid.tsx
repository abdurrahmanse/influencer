"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { FilterTabs } from "@/shared/ui/filter-tabs";
import { videoCategories, videos } from "../data";
import { VideoCard } from "./video-card";

export function VideoGrid() {
  const [category, setCategory] = useState<string>("All");
  const filtered = category === "All" ? videos : videos.filter((v) => v.category === category);

  return (
    <div>
      <FilterTabs
        options={videoCategories.map((c) => ({ value: c, label: c }))}
        value={category}
        onValueChange={setCategory}
      />
      <motion.div layout className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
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
    </div>
  );
}
