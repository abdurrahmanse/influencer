import { BlogGridSkeleton, PageHeroSkeleton } from "@/shared/ui/skeleton";

export default function BlogLoading() {
  return (
    <>
      <PageHeroSkeleton />
      <BlogGridSkeleton />
    </>
  );
}
