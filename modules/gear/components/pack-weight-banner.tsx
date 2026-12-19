"use client";

import { Weight } from "lucide-react";
import { TARGET_CARRYON_GRAMS, gearPage, type GearItem } from "@/data/gear";
import { CopyButton } from "@/shared/components/copy-button";
import { Card } from "@/shared/ui/card";
import { Progress } from "@/shared/ui/progress";

type PackWeightBannerProps = {
  items: readonly GearItem[];
  essentialGrams: number;
  fullKitGrams: number;
  totalItemsCount: number;
};

function formatPackingMarkdown(items: readonly GearItem[], totalGrams: number) {
  return [
    `# Aria Noor — Travel Filmmaking Kit (${(totalGrams / 1000).toFixed(2)} kg)`,
    ...items.map((i) => `- **${i.name}** (${i.category}, ${i.weightGrams}g) — ${i.spec}`),
  ].join("\n");
}

export function PackWeightBanner({
  items,
  essentialGrams,
  fullKitGrams,
  totalItemsCount,
}: PackWeightBannerProps) {
  const shownGrams = items.reduce((sum, item) => sum + item.weightGrams, 0);
  const pct = Math.min(100, Math.round((essentialGrams / TARGET_CARRYON_GRAMS) * 100));

  return (
    <Card variant="strong" className="gap-6 p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-primary uppercase">
            <Weight className="size-4" /> {gearPage.bannerEyebrow}
          </p>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Core essentials weigh{" "}
            <span className="text-gradient">{(essentialGrams / 1000).toFixed(2)} kg</span> of{" "}
            {(TARGET_CARRYON_GRAMS / 1000).toFixed(1)} kg limit
          </h2>
          <p className="text-sm text-muted-foreground">
            Full studio kit (all {totalItemsCount} items): {(fullKitGrams / 1000).toFixed(2)} kg · Showing{" "}
            {items.length} items ({(shownGrams / 1000).toFixed(2)} kg)
          </p>
        </div>

        <CopyButton
          variant="outline"
          text={() => formatPackingMarkdown(items, shownGrams)}
          label="Copy packing list"
          copiedLabel="Copied list"
          toastTitle="Packing list copied as Markdown!"
          className="shrink-0 self-start sm:self-center"
        />
      </div>
      <Progress value={pct} aria-label="Carry-on weight percentage" />
    </Card>
  );
}
