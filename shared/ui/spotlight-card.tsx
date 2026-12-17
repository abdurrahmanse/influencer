"use client";

import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

type SpotlightCardProps = ComponentProps<"div"> & {
  strong?: boolean;
};

/** Luxury pointer-tracking spotlight card with zero React state re-renders. */
export function SpotlightCard({ className, strong, children, onPointerMove, ...props }: SpotlightCardProps) {
  return (
    <div
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
        onPointerMove?.(e);
      }}
      className={cn(
        strong ? "glass-strong" : "glass",
        "spotlight-card relative overflow-hidden rounded-3xl transition-transform duration-500",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
