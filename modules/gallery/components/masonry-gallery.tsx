"use client";

import { LayoutGrid, Rows3 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import Masonry from "react-masonry-css";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import { artDataUri } from "@/shared/lib/art";
import { Button } from "@/shared/ui/button";
import { FilterTabs } from "@/shared/ui/filter-tabs";
import { Reveal } from "@/shared/ui/reveal";
import { galleryCategories, galleryItems } from "../data";

const breakpoints = { default: 3, 1024: 3, 700: 2, 480: 1 };

export function MasonryGallery() {
  const [category, setCategory] = useState<string>("All");
  const [layoutMode, setLayoutMode] = useState<"masonry" | "grid">("masonry");
  const [index, setIndex] = useState(-1);

  const filtered =
    category === "All" ? galleryItems : galleryItems.filter((item) => item.category === category);

  const slides = filtered.map((item) => ({
    src: artDataUri({ seed: item.seed, variant: item.variant, width: item.width, height: item.height }),
    width: item.width,
    height: item.height,
    alt: item.caption,
    title: `${item.caption} — ${item.location}`,
    description: `${item.category} · ${item.exif}`,
  }));

  const renderTile = (item: (typeof filtered)[number], i: number) => (
    <Reveal key={item.id} delay={(i % 3) * 0.06} className={layoutMode === "masonry" ? "mb-5" : ""}>
      <button
        type="button"
        onClick={() => setIndex(i)}
        data-cursor="view"
        className="group glass relative block w-full overflow-hidden rounded-3xl text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        style={{
          aspectRatio: layoutMode === "grid" ? "4 / 5" : `${item.width} / ${item.height}`,
        }}
      >
        <Image
          src={slides[i].src}
          alt={item.caption}
          fill
          unoptimized
          className="object-cover transition-transform duration-[900ms] group-hover:scale-110"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute inset-x-0 bottom-0 translate-y-3 p-5 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="block text-[10px] font-bold tracking-[0.22em] text-brand-2 uppercase">
            {item.category} · {item.exif}
          </span>
          <span className="mt-1 block font-display text-xl font-medium">{item.caption}</span>
          <span className="text-sm text-white/70">{item.location}</span>
        </span>
      </button>
    </Reveal>
  );

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <FilterTabs
          options={galleryCategories.map((c) => ({ value: c, label: c }))}
          value={category}
          onValueChange={(next) => {
            setCategory(next);
            setIndex(-1);
          }}
        />

        <div className="glass inline-flex self-start rounded-full p-1 sm:self-auto">
          <Button
            variant={layoutMode === "masonry" ? "default" : "ghost"}
            size="sm"
            className="h-9 rounded-full"
            onClick={() => setLayoutMode("masonry")}
          >
            <Rows3 /> Masonry
          </Button>
          <Button
            variant={layoutMode === "grid" ? "default" : "ghost"}
            size="sm"
            className="h-9 rounded-full"
            onClick={() => setLayoutMode("grid")}
          >
            <LayoutGrid /> Uniform
          </Button>
        </div>
      </div>

      {layoutMode === "masonry" ? (
        <Masonry breakpointCols={breakpoints} className="-ml-5 flex w-auto" columnClassName="pl-5">
          {filtered.map(renderTile)}
        </Masonry>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(renderTile)}</div>
      )}

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
        plugins={[Zoom, Fullscreen, Captions]}
        carousel={{ finite: false }}
      />
    </div>
  );
}
