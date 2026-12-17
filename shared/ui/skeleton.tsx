import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

/** Base animated shimmer skeleton primitive. */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn(
        "relative overflow-hidden rounded-2xl bg-foreground/8 before:absolute before:inset-0 before:animate-skeleton before:bg-gradient-to-r before:from-transparent before:via-foreground/10 before:to-transparent",
        className,
      )}
      {...props}
    />
  );
}

export {
  BlogGridSkeleton,
  CardGridSkeleton,
  DashboardChartsSkeleton,
  DetailPageSkeleton,
  GalleryMasonrySkeleton,
  HeroSceneSkeleton,
  PageHeroSkeleton,
  VideoGridSkeleton,
} from "@/shared/components/skeletons";
