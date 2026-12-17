"use client";

import Tilt from "react-parallax-tilt";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
};

/** 3D hover tilt with an optional light glare. Disabled on touch devices. */
export function TiltCard({ children, className, max = 8, glare = true }: TiltCardProps) {
  return (
    <Tilt
      tiltMaxAngleX={max}
      tiltMaxAngleY={max}
      glareEnable={glare}
      glareMaxOpacity={0.18}
      glareBorderRadius="1.5rem"
      scale={1.015}
      transitionSpeed={1800}
      className={cn("h-full [transform-style:preserve-3d]", className)}
    >
      {children}
    </Tilt>
  );
}
