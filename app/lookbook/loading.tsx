import { CardGridSkeleton, PageHeroSkeleton } from "@/shared/ui/skeleton";

export default function LookbookLoading() {
  return (
    <>
      <PageHeroSkeleton />
      <CardGridSkeleton count={6} aspect="aspect-[3/4]" />
    </>
  );
}
