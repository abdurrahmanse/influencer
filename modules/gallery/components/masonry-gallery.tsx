"use client";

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
import { Reveal } from "@/shared/ui/reveal";
import { galleryItems } from "../data";

const breakpoints = { default: 3, 1024: 3, 700: 2, 480: 1 };

export function MasonryGallery() {
  const [index, setIndex] = useState(-1);

  const slides = galleryItems.map((item) => ({
    src: artDataUri({ seed: item.seed, variant: item.variant, width: item.width, height: item.height }),
    width: item.width,
    height: item.height,
    alt: item.caption,
    title: item.caption,
    description: item.location,
  }));

  return (
    <>
      <Masonry breakpointCols={breakpoints} className="-ml-5 flex w-auto" columnClassName="pl-5">
        {galleryItems.map((item, i) => (
          <Reveal key={item.id} delay={(i % 3) * 0.08} className="mb-5">
            <button
              type="button"
              onClick={() => setIndex(i)}
              data-cursor="view"
              className="group glass relative block w-full overflow-hidden rounded-3xl text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              style={{ aspectRatio: `${item.width} / ${item.height}` }}
            >
              <Image
                src={slides[i].src}
                alt={item.caption}
                fill
                unoptimized
                className="object-cover transition-transform duration-[900ms] group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 translate-y-3 p-5 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="block font-display text-xl font-medium">{item.caption}</span>
                <span className="text-sm text-white/70">{item.location}</span>
              </span>
            </button>
          </Reveal>
        ))}
      </Masonry>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
        plugins={[Zoom, Fullscreen, Captions]}
        carousel={{ finite: false }}
      />
    </>
  );
}
