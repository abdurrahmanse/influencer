"use client";

import { Eye, Play } from "lucide-react";
import { useEffect, useState } from "react";
import type { Video } from "@/data/videos";
import { BookmarkButton } from "@/shared/components/bookmark-button";
import { cn } from "@/shared/lib/cn";
import { formatCompact, formatDate } from "@/shared/lib/format";
import { useBookmarksStore } from "@/shared/store/bookmarks-store";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Dialog, DialogTrigger } from "@/shared/ui/dialog";
import { FacebookIcon, YoutubeIcon } from "@/shared/ui/social-icons";
import { VideoPlayerModal } from "./video-player-modal";

export function VideoCard({ video, className }: { video: Video; className?: string }) {
  const PlatformIcon = video.platform === "youtube" ? YoutubeIcon : FacebookIcon;
  const { videoSlugs, toggleVideo } = useBookmarksStore();
  const saved = videoSlugs.includes(video.slug);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === `#${video.slug}`) {
        setOpen(true);
      }
    };
    const raf = window.requestAnimationFrame(syncHash);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", syncHash);
    };
  }, [video.slug]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <div id={video.slug} className={cn("group relative scroll-mt-28", className)}>
        <DialogTrigger asChild>
          <button type="button" data-cursor="play" className="block w-full text-left outline-none">
            <div className="glass relative aspect-video overflow-hidden rounded-3xl transition-transform duration-500 group-hover:-translate-y-1.5 group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50">
              <ArtImage
                src={video.image}
                seed={video.art.seed}
                variant={video.art.variant}
                alt={video.title}
                width={960}
                height={540}
                className="transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <Badge variant="glass" className="absolute top-4 left-4 text-white">
                <PlatformIcon /> {video.category}
              </Badge>
              <span className="absolute right-4 bottom-4 rounded-lg bg-black/70 px-2 py-1 text-xs font-semibold text-white">
                {video.duration}
              </span>
              <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="grid size-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-2xl">
                  <Play className="ml-1 size-6 fill-current" />
                </span>
              </span>
            </div>
            <h3 className="mt-5 font-display text-xl leading-snug font-bold text-balance transition-colors group-hover:text-primary">
              {video.title}
            </h3>
            <p className="mt-1.5 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Eye className="size-4" /> {formatCompact(video.views)} views
              </span>
              <span aria-hidden>·</span>
              <time dateTime={video.date}>{formatDate(video.date)}</time>
            </p>
          </button>
        </DialogTrigger>

        <BookmarkButton
          variant="floating"
          saved={saved}
          onToggle={() => toggleVideo(video.slug)}
          itemLabel={video.title}
          itemType="film"
          className="absolute top-4 right-4 z-10"
        />
      </div>

      {open && (
        <VideoPlayerModal
          video={video}
          open={open}
          saved={saved}
          onToggleSave={() => toggleVideo(video.slug)}
        />
      )}
    </Dialog>
  );
}
