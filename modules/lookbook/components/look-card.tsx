"use client";

import { MapPin, Sparkles } from "lucide-react";
import type { LookbookItem } from "@/data/lookbook";
import { BookmarkButton } from "@/shared/components/bookmark-button";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { TiltCard } from "@/shared/ui/tilt-card";

type LookCardProps = {
  look: LookbookItem;
  saved: boolean;
  onToggleSave: () => void;
  onSelect: () => void;
};

export function LookCard({ look, saved, onToggleSave, onSelect }: LookCardProps) {
  return (
    <TiltCard max={6}>
      <div className="glass group relative flex h-full flex-col overflow-hidden rounded-[2rem]">
        <div className="relative aspect-[3/4] overflow-hidden">
          <button
            type="button"
            onClick={onSelect}
            data-cursor="view"
            aria-label={`Inspect ${look.title} outfit breakdown`}
            className="relative block size-full text-left outline-none"
          >
            <ArtImage
              src={look.image}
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

          <BookmarkButton
            variant="floating"
            saved={saved}
            onToggle={onToggleSave}
            itemLabel={look.title}
            itemType="look"
            className="absolute top-5 right-5 size-10"
          />

          <button
            type="button"
            onClick={onSelect}
            className="absolute inset-x-0 bottom-0 p-6 text-left text-white"
          >
            <p className="flex items-center gap-1.5 text-xs font-semibold tracking-widest text-white/75 uppercase">
              <MapPin className="size-3.5" /> {look.location}
            </p>
            <h3 className="mt-1 font-display text-3xl font-bold">{look.title}</h3>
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
              <span className="text-xs font-semibold tracking-widest text-brand-2 uppercase">
                {look.pieces.length} pieces →
              </span>
            </div>
          </button>
        </div>
      </div>
    </TiltCard>
  );
}
