"use client";

import { useGSAP } from "@gsap/react";
import SplitType from "split-type";
import { useRef, type ElementType } from "react";
import { registerGsap } from "@/shared/lib/gsap";
import { cn } from "@/shared/lib/cn";

type SplitHeadingProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Animate on scroll into view (default) or immediately on mount. */
  trigger?: "scroll" | "mount";
  delay?: number;
  by?: "words" | "chars";
};

/** Splits text into words/characters and animates them in with GSAP. */
export function SplitHeading({
  text,
  as: Tag = "h2",
  className,
  trigger = "scroll",
  delay = 0,
  by = "words",
}: SplitHeadingProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const gsap = registerGsap();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.style.visibility = "visible";
      if (reduce) return;

      const split = new SplitType(el, { types: "lines,words,chars", tagName: "span" });
      const targets = by === "chars" ? split.chars : split.words;
      if (!targets?.length) return;

      // Mask each line so glyphs rise from below a clip edge.
      split.lines?.forEach((line) => {
        line.style.overflow = "clip";
        line.style.paddingBottom = "0.12em";
        line.style.marginBottom = "-0.12em";
      });

      gsap.from(targets, {
        yPercent: 115,
        rotate: 6,
        opacity: 0,
        duration: 1.1,
        delay,
        ease: "expo.out",
        stagger: by === "chars" ? 0.02 : 0.06,
        scrollTrigger:
          trigger === "scroll"
            ? { trigger: el, start: "top 88%", once: true }
            : undefined,
      });

      return () => split.revert();
    },
    { scope: ref, dependencies: [text, by, trigger, delay] },
  );

  return (
    <Tag ref={ref} className={cn(className)} style={{ visibility: "hidden" }}>
      {text}
    </Tag>
  );
}
