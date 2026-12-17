"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { lookSeasons, looks, type LookbookItem } from "@/data/lookbook";
import { useBookmarksStore } from "@/shared/store/bookmarks-store";
import { FilterTabs } from "@/shared/ui/filter-tabs";
import { LookCard } from "./look-card";
import { LookDetailSheet } from "./look-detail-sheet";

export function LookbookShowcase() {
  const [season, setSeason] = useState<string>("All");
  const [selected, setSelected] = useState<LookbookItem | null>(null);
  const { lookIds, toggleLook } = useBookmarksStore();

  const filtered = season === "All" ? looks : looks.filter((l) => l.season === season);

  return (
    <div>
      <FilterTabs
        options={lookSeasons.map((s) => ({ value: s, label: s }))}
        value={season}
        onValueChange={setSeason}
      />

      <motion.div layout className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((look) => (
            <motion.div
              key={look.id}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4 }}
            >
              <LookCard
                look={look}
                saved={lookIds.includes(look.id)}
                onToggleSave={() => toggleLook(look.id)}
                onSelect={() => setSelected(look)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <LookDetailSheet
        look={selected}
        saved={selected ? lookIds.includes(selected.id) : false}
        onClose={() => setSelected(null)}
        onToggleSave={toggleLook}
      />
    </div>
  );
}
