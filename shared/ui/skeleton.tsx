import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";
import { Container, Section } from "@/shared/ui/container";

/** Base animated shimmer skeleton block. */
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

export function PageHeroSkeleton() {
  return (
    <section className="pt-40 pb-16 sm:pt-48">
      <Container>
        <Skeleton className="mb-6 h-4 w-36 rounded-full" />
        <Skeleton className="h-14 w-4/5 max-w-4xl rounded-3xl sm:h-20" />
        <Skeleton className="mt-4 h-14 w-3/5 max-w-2xl rounded-3xl sm:h-20" />
        <Skeleton className="mt-8 h-6 w-full max-w-xl rounded-full" />
      </Container>
    </section>
  );
}

export function CardGridSkeleton({
  count = 6,
  aspect = "aspect-[4/5]",
}: {
  count?: number;
  aspect?: string;
}) {
  return (
    <Section className="pt-8">
      <Container>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="space-y-4">
              <Skeleton className={cn("w-full rounded-3xl", aspect)} />
              <Skeleton className="h-6 w-3/4 rounded-full" />
              <Skeleton className="h-4 w-1/2 rounded-full" />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function VideoGridSkeleton() {
  return (
    <Section className="pt-8">
      <Container>
        <div className="mb-10 flex flex-wrap gap-3">
          <Skeleton className="h-12 w-72 rounded-full" />
          <Skeleton className="h-12 w-48 rounded-full" />
        </div>
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="aspect-video w-full rounded-3xl" />
              <Skeleton className="h-6 w-4/5 rounded-full" />
              <Skeleton className="h-4 w-2/5 rounded-full" />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function BlogGridSkeleton() {
  return <CardGridSkeleton count={6} aspect="aspect-[16/11]" />;
}

export function GalleryMasonrySkeleton() {
  const heights = ["h-80", "h-64", "h-96", "h-72", "h-88", "h-64"];
  return (
    <Section className="pt-8">
      <Container>
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {heights.map((h, i) => (
            <Skeleton key={i} className={cn("w-full break-inside-avoid rounded-3xl", h)} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function DashboardChartsSkeleton() {
  return (
    <Section className="pt-8">
      <Container className="space-y-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-3xl" />
          ))}
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          <Skeleton className="h-88 rounded-3xl lg:col-span-2" />
          <Skeleton className="h-88 rounded-3xl" />
        </div>
        <Skeleton className="h-72 rounded-3xl" />
      </Container>
    </Section>
  );
}

export function DetailPageSkeleton() {
  return (
    <article className="pt-40 pb-20 sm:pt-48">
      <Container className="max-w-4xl space-y-6">
        <Skeleton className="h-9 w-32 rounded-full" />
        <Skeleton className="h-16 w-4/5 rounded-3xl" />
        <Skeleton className="h-6 w-2/3 rounded-full" />
        <Skeleton className="mt-8 aspect-[21/9] w-full rounded-[2rem]" />
        <div className="space-y-4 pt-8">
          <Skeleton className="h-5 w-full rounded-full" />
          <Skeleton className="h-5 w-11/12 rounded-full" />
          <Skeleton className="h-5 w-4/5 rounded-full" />
        </div>
      </Container>
    </article>
  );
}

export function HeroSceneSkeleton() {
  return (
    <div className="grid size-full place-items-center" aria-hidden>
      <div className="relative size-64 sm:size-80">
        <Skeleton className="size-full rounded-full opacity-50" />
        <div className="glass absolute inset-8 animate-pulse rounded-full" />
      </div>
    </div>
  );
}
