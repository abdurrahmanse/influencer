import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

export function GlassCard({
  className,
  strong,
  ...props
}: ComponentProps<"div"> & { strong?: boolean }) {
  return (
    <div
      className={cn(strong ? "glass-strong" : "glass", "rounded-3xl", className)}
      {...props}
    />
  );
}
