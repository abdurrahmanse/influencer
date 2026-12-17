import { CardGridSkeleton, PageHeroSkeleton } from "@/shared/ui/skeleton";

export default function GearLoading() {
  return (
    <>
      <PageHeroSkeleton />
      <CardGridSkeleton count={6} aspect="aspect-[4/3]" />
    </>
  );
}
