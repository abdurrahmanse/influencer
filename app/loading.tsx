import { PageHeroSkeleton, CardGridSkeleton } from "@/shared/ui/skeleton";

export default function Loading() {
  return (
    <>
      <PageHeroSkeleton />
      <CardGridSkeleton count={3} aspect="aspect-video" />
    </>
  );
}
