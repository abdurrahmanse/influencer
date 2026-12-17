import { PageHeroSkeleton, VideoGridSkeleton } from "@/shared/ui/skeleton";

export default function VideosLoading() {
  return (
    <>
      <PageHeroSkeleton />
      <VideoGridSkeleton />
    </>
  );
}
