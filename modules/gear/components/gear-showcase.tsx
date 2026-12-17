"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { gearCategories, gearItems, gearPage } from "@/data/gear";
import { SearchInput } from "@/shared/components/search-input";
import { EmptyState } from "@/shared/ui/empty-state";
import { FilterTabs } from "@/shared/ui/filter-tabs";
import { GearCard } from "./gear-card";
import { PackWeightBanner } from "./pack-weight-banner";

export function GearShowcase() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = gearItems
    .filter((g) => category === "All" || g.category === category)
    .filter((g) => !q || g.name.toLowerCase().includes(q) || g.spec.toLowerCase().includes(q));

  const fullKitGrams = gearItems.reduce((sum, item) => sum + item.weightGrams, 0);
  const essentialGrams = gearItems
    .filter((i) => i.essential)
    .reduce((sum, item) => sum + item.weightGrams, 0);

  return (
    <div className="space-y-10">
      <PackWeightBanner
        items={filtered}
        essentialGrams={essentialGrams}
        fullKitGrams={fullKitGrams}
        totalItemsCount={gearItems.length}
      />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterTabs
          options={gearCategories.map((c) => ({ value: c, label: c }))}
          value={category}
          onValueChange={setCategory}
        />
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder={gearPage.searchPlaceholder}
          ariaLabel={gearPage.searchPlaceholder}
          className="min-w-56"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={gearPage.emptyState.title}
          description={gearPage.emptyState.description}
          actionLabel={gearPage.emptyState.actionLabel}
          onAction={() => {
            setCategory("All");
            setQuery("");
          }}
        />
      ) : (
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
              >
                <GearCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
