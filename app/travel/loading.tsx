import { CardGridSkeleton, PageHeroSkeleton } from "@/shared/ui/skeleton";

export default function TravelLoading() {
  return (
    <>
      <PageHeroSkeleton />
      <CardGridSkeleton count={6} aspect="aspect-[4/5]" />
    </>
  );
}
