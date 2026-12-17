"use client";

import Marquee from "react-fast-marquee";
import type { ReactNode } from "react";

type MarqueeStripProps = {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
};

export function MarqueeStrip({
  children,
  speed = 40,
  reverse,
  pauseOnHover = true,
  className,
}: MarqueeStripProps) {
  return (
    <Marquee
      speed={speed}
      direction={reverse ? "right" : "left"}
      pauseOnHover={pauseOnHover}
      autoFill
      className={className}
    >
      {children}
    </Marquee>
  );
}
