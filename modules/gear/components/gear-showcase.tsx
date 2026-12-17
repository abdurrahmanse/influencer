"use client";

import { Check, Copy, Feather, Sparkles, Weight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { FilterTabs } from "@/shared/ui/filter-tabs";
import { Progress } from "@/shared/ui/progress";
import { TARGET_CARRYON_GRAMS, gearCategories, gearItems } from "../data";

export function GearShowcase() {
  const [category, setCategory] = useState<string>("All");
  const [copied, setCopied] = useState(false);

  const filtered = category === "All" ? gearItems : gearItems.filter((g) => g.category === category);
  const totalGrams = filtered.reduce((sum, item) => sum + item.weightGrams, 0);
  const fullKitGrams = gearItems.reduce((sum, item) => sum + item.weightGrams, 0);
  const essentialGrams = gearItems
    .filter((i) => i.essential)
    .reduce((sum, item) => sum + item.weightGrams, 0);
  const pct = Math.min(100, Math.round((essentialGrams / TARGET_CARRYON_GRAMS) * 100));

  const handleCopyList = async () => {
    const md = [
      `# Aria Noor — Travel Filmmaking Kit (${(totalGrams / 1000).toFixed(2)} kg)`,
      ...filtered.map((i) => `- **${i.name}** (${i.category}, ${i.weightGrams}g) — ${i.spec}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      toast.success("Packing list copied as Markdown!");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Unable to copy packing list.");
    }
  };

  return (
    <div className="space-y-10">
      <Card variant="strong" className="gap-6 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-primary uppercase">
              <Weight className="size-4" /> Carry-on Discipline
            </p>
            <h2 className="font-display text-2xl font-medium sm:text-3xl">
              Core essentials weigh{" "}
              <span className="text-gradient">{(essentialGrams / 1000).toFixed(2)} kg</span> of{" "}
              {(TARGET_CARRYON_GRAMS / 1000).toFixed(1)} kg limit
            </h2>
            <p className="text-sm text-muted-foreground">
              Full studio kit (all {gearItems.length} items): {(fullKitGrams / 1000).toFixed(2)} kg · Showing{" "}
              {filtered.length} items ({(totalGrams / 1000).toFixed(2)} kg)
            </p>
          </div>
          <Button variant="outline" onClick={handleCopyList} className="shrink-0 self-start sm:self-center">
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied list" : "Copy packing list"}
          </Button>
        </div>
        <Progress value={pct} aria-label="Carry-on weight percentage" />
      </Card>

      <FilterTabs
        options={gearCategories.map((c) => ({ value: c, label: c }))}
        value={category}
        onValueChange={setCategory}
      />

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
              <Card className="h-full justify-between">
                <CardHeader>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <Badge variant={item.essential ? "default" : "glass"}>
                      {item.essential ? <Sparkles /> : <Feather />}
                      {item.essential ? "Core Essential" : item.category}
                    </Badge>
                    <span className="text-xs font-bold tracking-wider text-muted-foreground">
                      {item.weightGrams}g
                    </span>
                  </div>
                  <CardTitle className="text-2xl">{item.name}</CardTitle>
                  <CardDescription className="font-medium text-primary/90">{item.spec}</CardDescription>
                </CardHeader>
                <CardContent className="pb-6">
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.why}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
