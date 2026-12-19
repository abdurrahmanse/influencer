"use client";

import Image from "next/image";
import type { GalleryItem } from "@/data/gallery";
import { Reveal } from "@/shared/ui/reveal";

type GalleryTileProps = {
  item: GalleryItem;
  src: string;
  index: number;
  layoutMode: "masonry" | "grid";
  onOpen: () => void;
};

export function GalleryTile({ item, src, index, layoutMode, onOpen }: GalleryTileProps) {
  return (
    <Reveal delay={(index % 3) * 0.06} className={layoutMode === "masonry" ? "mb-5" : ""}>
      <button
        type="button"
        onClick={onOpen}
        data-cursor="view"
        className="group glass relative block w-full overflow-hidden rounded-3xl text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        style={{
          aspectRatio: layoutMode === "grid" ? "4 / 5" : `${item.width} / ${item.height}`,
        }}
      >
        <Image
          src={src}
          alt={item.caption}
          fill
          unoptimized
          className="object-cover transition-transform duration-[900ms] group-hover:scale-110"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute inset-x-0 bottom-0 translate-y-3 p-5 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="block text-[10px] font-semibold tracking-[0.22em] text-brand-2 uppercase">
            {item.category} · {item.exif}
          </span>
          <span className="mt-1 block font-display text-xl font-bold">{item.caption}</span>
          <span className="text-sm text-white/70">{item.location}</span>
        </span>
      </button>
    </Reveal>
  );
}
