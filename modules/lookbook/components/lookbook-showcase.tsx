"use client";

import { Bookmark, Camera, Check, Copy, MapPin, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useIsClient } from "usehooks-ts";
import { cn } from "@/shared/lib/cn";
import { useBookmarksStore } from "@/shared/store/bookmarks-store";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { FilterTabs } from "@/shared/ui/filter-tabs";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { Separator } from "@/shared/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/shared/ui/sheet";
import { TiltCard } from "@/shared/ui/tilt-card";
import { lookSeasons, looks, type LookbookItem } from "../data";

export function LookbookShowcase() {
  const [season, setSeason] = useState<string>("All");
  const [selected, setSelected] = useState<LookbookItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const isClient = useIsClient();
  const { lookIds, toggleLook } = useBookmarksStore();

  const filtered = season === "All" ? looks : looks.filter((l) => l.season === season);

  const handleCopyCredits = async (look: LookbookItem) => {
    const lines = [
      `${look.title} (${look.season} · ${look.year})`,
      `Location: ${look.location} | Client: ${look.client} | Photo: ${look.photographer}`,
      ...look.pieces.map((p) => `- ${p.slot}: ${p.item} by ${p.brand}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(lines);
      setCopiedId(look.id);
      toast.success("Look credits copied!", { description: look.title });
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      toast.error("Unable to copy credits.");
    }
  };

  return (
    <div>
      <FilterTabs
        options={lookSeasons.map((s) => ({ value: s, label: s }))}
        value={season}
        onValueChange={setSeason}
      />

      <motion.div layout className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((look) => {
            const saved = isClient && lookIds.includes(look.id);
            return (
              <motion.div
                key={look.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4 }}
              >
                <TiltCard max={6}>
                  <div className="glass group relative flex h-full flex-col overflow-hidden rounded-[2rem]">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setSelected(look)}
                        data-cursor="view"
                        aria-label={`Inspect ${look.title} outfit breakdown`}
                        className="relative block size-full text-left outline-none"
                      >
                        <ArtImage
                          seed={look.art.seed}
                          variant={look.art.variant}
                          alt={`${look.title} — ${look.location}`}
                          className="transition-transform duration-[1100ms] ease-out group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                      </button>

                      <Badge variant="glass" className="pointer-events-none absolute top-5 left-5 text-white">
                        <Sparkles /> {look.season}
                      </Badge>

                      <button
                        type="button"
                        onClick={() => {
                          toggleLook(look.id);
                          toast(saved ? "Removed from saved looks" : "Saved to your board", {
                            description: look.title,
                          });
                        }}
                        aria-label={saved ? `Unsave ${look.title}` : `Save ${look.title}`}
                        className={cn(
                          "glass absolute top-5 right-5 grid size-10 place-items-center rounded-full text-white transition-transform hover:scale-110",
                          saved && "bg-primary text-primary-foreground",
                        )}
                      >
                        <Bookmark className={cn("size-4", saved && "fill-current")} />
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelected(look)}
                        className="absolute inset-x-0 bottom-0 p-6 text-left text-white"
                      >
                        <p className="flex items-center gap-1.5 text-xs font-bold tracking-widest text-white/75 uppercase">
                          <MapPin className="size-3.5" /> {look.location}
                        </p>
                        <h3 className="mt-1 font-display text-3xl font-medium">{look.title}</h3>
                        <p className="mt-2 line-clamp-2 text-sm text-white/75">{look.notes}</p>
                        <div className="mt-4 flex items-center justify-between">
                          <span className="flex -space-x-1.5">
                            {look.palette.map((c) => (
                              <span
                                key={c}
                                className="size-4 rounded-full ring-2 ring-black/40"
                                style={{ background: c }}
                              />
                            ))}
                          </span>
                          <span className="text-xs font-bold tracking-widest uppercase text-brand-2">
                            {look.pieces.length} pieces →
                          </span>
                        </div>
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <Sheet open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <SheetContent side="right" className="gap-0 p-0">
          {selected && (
            <>
              <SheetHeader className="border-b pr-14">
                <Badge className="w-fit">{selected.season}</Badge>
                <SheetTitle>{selected.title}</SheetTitle>
                <SheetDescription>
                  {selected.location} · {selected.client}
                </SheetDescription>
              </SheetHeader>

              <ScrollArea className="flex-1 px-6 py-5">
                <div className="space-y-6 pb-4">
                  <div className="glass relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <ArtImage
                      seed={selected.art.seed}
                      variant={selected.art.variant}
                      alt={selected.title}
                    />
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">{selected.notes}</p>

                  <div className="grid grid-cols-2 gap-3 rounded-2xl border p-4 text-sm">
                    <div>
                      <p className="text-[11px] font-bold tracking-widest text-subtle uppercase">Photographer</p>
                      <p className="mt-1 flex items-center gap-1.5 font-semibold">
                        <Camera className="size-3.5 text-primary" /> {selected.photographer}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold tracking-widest text-subtle uppercase">Palette</p>
                      <div className="mt-1.5 flex gap-1.5">
                        {selected.palette.map((c) => (
                          <span key={c} className="size-5 rounded-full ring-1 ring-border" style={{ background: c }} />
                        ))}
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-subtle uppercase">
                      Outfit Breakdown
                    </p>
                    <ul className="space-y-2.5">
                      {selected.pieces.map((p) => (
                        <li
                          key={p.slot + p.item}
                          className="glass flex items-center justify-between gap-3 rounded-2xl px-4 py-3"
                        >
                          <div>
                            <p className="text-[11px] font-bold tracking-wider text-primary uppercase">
                              {p.slot}
                            </p>
                            <p className="font-semibold">{p.item}</p>
                          </div>
                          <span className="text-xs text-muted-foreground">{p.brand}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollArea>

              <SheetFooter className="flex-row gap-2 border-t">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleCopyCredits(selected)}
                >
                  {copiedId === selected.id ? <Check /> : <Copy />}
                  {copiedId === selected.id ? "Copied" : "Copy Credits"}
                </Button>
                <Button
                  variant={isClient && lookIds.includes(selected.id) ? "default" : "glass"}
                  onClick={() => toggleLook(selected.id)}
                >
                  <Bookmark className={cn(isClient && lookIds.includes(selected.id) && "fill-current")} />
                  {isClient && lookIds.includes(selected.id) ? "Saved" : "Save"}
                </Button>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
