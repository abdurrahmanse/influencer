"use client";

import { Camera } from "lucide-react";
import type { LookbookItem } from "@/data/lookbook";
import { BookmarkButton } from "@/shared/components/bookmark-button";
import { CopyButton } from "@/shared/components/copy-button";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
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

type LookDetailSheetProps = {
  look: LookbookItem | null;
  saved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
};

function formatLookCredits(look: LookbookItem) {
  return [
    `${look.title} (${look.season} · ${look.year})`,
    `Location: ${look.location} | Client: ${look.client} | Photo: ${look.photographer}`,
    ...look.pieces.map((p) => `- ${p.slot}: ${p.item} by ${p.brand}`),
  ].join("\n");
}

export function LookDetailSheet({ look, saved, onClose, onToggleSave }: LookDetailSheetProps) {
  return (
    <Sheet open={!!look} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className="gap-0 p-0">
        {look && (
          <>
            <SheetHeader className="border-b pr-14">
              <Badge className="w-fit">{look.season}</Badge>
              <SheetTitle>{look.title}</SheetTitle>
              <SheetDescription>
                {look.location} · {look.client}
              </SheetDescription>
            </SheetHeader>

            <ScrollArea className="flex-1 px-6 py-5">
              <div className="space-y-6 pb-4">
                <div className="glass relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <ArtImage
                    src={look.image}
                    seed={look.art.seed}
                    variant={look.art.variant}
                    alt={look.title}
                  />
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">{look.notes}</p>

                <div className="grid grid-cols-2 gap-3 rounded-2xl border p-4 text-sm">
                  <div>
                    <p className="text-[11px] font-semibold tracking-widest text-subtle uppercase">
                      Photographer
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 font-semibold">
                      <Camera className="size-3.5 text-primary" /> {look.photographer}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold tracking-widest text-subtle uppercase">Palette</p>
                    <div className="mt-1.5 flex gap-1.5">
                      {look.palette.map((c) => (
                        <span
                          key={c}
                          className="size-5 rounded-full ring-1 ring-border"
                          style={{ background: c }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <p className="mb-3 text-[11px] font-semibold tracking-[0.22em] text-subtle uppercase">
                    Outfit Breakdown
                  </p>
                  <ul className="space-y-2.5">
                    {look.pieces.map((p) => (
                      <li
                        key={p.slot + p.item}
                        className="glass flex items-center justify-between gap-3 rounded-2xl px-4 py-3"
                      >
                        <div>
                          <p className="text-[11px] font-semibold tracking-wider text-primary uppercase">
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
              <CopyButton
                variant="outline"
                className="flex-1"
                text={() => formatLookCredits(look)}
                label="Copy Credits"
                toastTitle="Look credits copied!"
                toastDescription={look.title}
              />
              <BookmarkButton
                saved={saved}
                onToggle={() => onToggleSave(look.id)}
                itemLabel={look.title}
                itemType="look"
                size="default"
              />
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
