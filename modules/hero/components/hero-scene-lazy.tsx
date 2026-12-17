"use client";

import dynamic from "next/dynamic";
import { useInView } from "react-intersection-observer";
import { HeroSceneSkeleton } from "@/shared/ui/skeleton";

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => <HeroSceneSkeleton />,
});

/** Mounts the WebGL scene only while on screen (saves GPU when scrolled away). */
export function HeroSceneLazy() {
  const { ref, inView } = useInView({ rootMargin: "100px" });
  return (
    <div ref={ref} className="absolute inset-0">
      {inView ? <HeroScene /> : <HeroSceneSkeleton />}
    </div>
  );
}
