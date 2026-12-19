"use client";

import { LayoutGrid, Rows3 } from "lucide-react";
import { useState } from "react";
import Masonry from "react-masonry-css";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import { galleryCategories, galleryItems } from "@/data/gallery";
import { artDataUri } from "@/shared/lib/art";
import { Button } from "@/shared/ui/button";
import { FilterTabs } from "@/shared/ui/filter-tabs";
import { GalleryTile } from "./gallery-tile";

const breakpoints = { default: 3, 1024: 3, 700: 2, 480: 1 };

export function MasonryGallery() {
  const [category, setCategory] = useState<string>("All");
  const [layoutMode, setLayoutMode] = useState<"masonry" | "grid">("masonry");
  const [index, setIndex] = useState(-1);

  const filtered =
    category === "All" ? galleryItems : galleryItems.filter((item) => item.category === category);

  const slides = filtered.map((item) => ({
    src:
      item.image ??
      artDataUri({ seed: item.seed, variant: item.variant, width: item.width, height: item.height }),
    width: item.width,
    height: item.height,
    alt: item.caption,
    title: `${item.caption} — ${item.location}`,
    description: `${item.category} · ${item.exif}`,
  }));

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
          {filtered.map((item, i) => (
            <GalleryTile
              key={item.id}
              item={item}
              src={slides[i].src}
              index={i}
              layoutMode="masonry"
              onOpen={() => setIndex(i)}
            />
          ))}
        </Masonry>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, i) => (
            <GalleryTile
              key={item.id}
              item={item}
              src={slides[i].src}
              index={i}
              layoutMode="grid"
              onOpen={() => setIndex(i)}
            />
          ))}
        </div>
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
