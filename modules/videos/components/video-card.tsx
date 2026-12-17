"use client";

import { ExternalLink, Eye, Play } from "lucide-react";
import { formatCompact, formatDate } from "@/shared/lib/format";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { ArtImage } from "@/shared/ui/art-image";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/shared/ui/dialog";
import { YoutubeIcon, FacebookIcon } from "@/shared/ui/social-icons";
import type { Video } from "../data";

export function VideoCard({ video, className }: { video: Video; className?: string }) {
  const PlatformIcon = video.platform === "youtube" ? YoutubeIcon : FacebookIcon;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          data-cursor="play"
          className={`group block w-full text-left outline-none ${className ?? ""}`}
        >
          <div className="glass relative aspect-video overflow-hidden rounded-3xl transition-transform duration-500 group-hover:-translate-y-1.5 group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50">
            <ArtImage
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
            <span className="absolute right-4 bottom-4 rounded-lg bg-black/70 px-2 py-1 text-xs font-bold text-white">
              {video.duration}
            </span>
            <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="grid size-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-2xl">
                <Play className="ml-1 size-6 fill-current" />
              </span>
            </span>
          </div>
          <h3 className="mt-5 font-display text-xl leading-snug font-medium text-balance transition-colors group-hover:text-primary">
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

      <DialogContent className="w-[min(94vw,60rem)]">
        <div className="relative aspect-video w-full overflow-hidden">
          <ArtImage seed={video.art.seed} variant={video.art.variant} alt={video.title} width={1280} height={720} />
          <div className="absolute inset-0 grid place-items-center bg-black/30">
            <span className="grid size-24 animate-pulse place-items-center rounded-full bg-primary text-primary-foreground">
              <Play className="ml-1.5 size-9 fill-current" />
            </span>
          </div>
        </div>
        <div className="space-y-4 p-8 pt-2">
          <Badge>{video.category}</Badge>
          <DialogTitle className="text-3xl">{video.title}</DialogTitle>
          <DialogDescription className="text-base">{video.description}</DialogDescription>
          <p className="text-sm text-muted-foreground">
            {formatCompact(video.views)} views · {video.duration} · {formatDate(video.date, "MMMM d, yyyy")}
          </p>
          <Button asChild>
            <a
              href={video.platform === "youtube" ? "https://youtube.com" : "https://facebook.com"}
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch on {video.platform === "youtube" ? "YouTube" : "Facebook"} <ExternalLink />
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
