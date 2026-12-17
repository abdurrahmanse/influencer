"use client";

import dynamic from "next/dynamic";
import { useInView } from "react-intersection-observer";

const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

/** Mounts the WebGL scene only while on screen (saves GPU when scrolled away). */
export function HeroSceneLazy() {
  const { ref, inView } = useInView({ rootMargin: "100px" });
  return (
    <div ref={ref} className="absolute inset-0">
      {inView && <HeroScene />}
    </div>
  );
}
