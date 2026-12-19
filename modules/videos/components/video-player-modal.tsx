"use client";

import { ExternalLink, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { defaultVideoChapters, type Video } from "@/data/videos";
import { BookmarkButton } from "@/shared/components/bookmark-button";
import { CopyButton } from "@/shared/components/copy-button";
import { cn } from "@/shared/lib/cn";
import { formatCompact, formatDate } from "@/shared/lib/format";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { DialogContent, DialogDescription, DialogTitle } from "@/shared/ui/dialog";
import { Progress } from "@/shared/ui/progress";

type VideoPlayerModalProps = {
  video: Video;
  open: boolean;
  saved: boolean;
  onToggleSave: () => void;
};

export function VideoPlayerModal({ video, open, saved, onToggleSave }: VideoPlayerModalProps) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    if (!open || !playing) return;
    const id = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : Math.min(100, p + 1.5)));
    }, 350);
    return () => window.clearInterval(id);
  }, [open, playing]);

  return (
    <DialogContent className="w-[min(94vw,60rem)]">
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <ArtImage
          src={video.image}
          seed={video.art.seed}
          variant={video.art.variant}
          alt={video.title}
          width={1280}
          height={720}
          className={cn("transition-transform duration-1000", playing && "scale-105")}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause preview" : "Play preview"}
          className="absolute inset-0 grid place-items-center"
        >
          <span className="grid size-20 place-items-center rounded-full bg-primary text-primary-foreground shadow-2xl transition-transform hover:scale-110">
            {playing ? (
              <Pause className="size-8 fill-current" />
            ) : (
              <Play className="ml-1 size-8 fill-current" />
            )}
          </span>
        </button>

        <div className="absolute inset-x-0 bottom-0 space-y-3 p-4 sm:p-6">
          <Progress value={progress} aria-label="Preview playback progress" />
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white">
            <div className="flex flex-wrap items-center gap-1.5">
              {defaultVideoChapters.map((ch) => (
                <button
                  key={ch.label}
                  type="button"
                  onClick={() => {
                    setProgress(ch.progress);
                    setPlaying(true);
                  }}
                  className="rounded-full bg-white/15 px-2.5 py-1 font-semibold backdrop-blur-md transition-colors hover:bg-primary"
                >
                  {ch.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute" : "Mute"}
              className="grid size-8 place-items-center rounded-full bg-white/15 backdrop-blur-md hover:bg-white/25"
            >
              {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-6 pt-2 sm:p-8 sm:pt-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{video.category}</Badge>
          <Badge variant="outline">{video.platform}</Badge>
        </div>
        <DialogTitle className="text-3xl">{video.title}</DialogTitle>
        <DialogDescription className="text-base">{video.description}</DialogDescription>
        <p className="text-sm text-muted-foreground">
          {formatCompact(video.views)} views · {video.duration} · {formatDate(video.date, "MMMM d, yyyy")}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Button asChild>
            <a
              href={video.platform === "youtube" ? "https://youtube.com" : "https://facebook.com"}
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch on {video.platform === "youtube" ? "YouTube" : "Facebook"} <ExternalLink />
            </a>
          </Button>
          <BookmarkButton
            saved={saved}
            onToggle={onToggleSave}
            itemLabel={video.title}
            itemType="film"
            size="default"
          />
          <CopyButton
            variant="ghost"
            text={() => `${window.location.origin}/videos#${video.slug}`}
            label="Copy link"
            toastTitle="Film link copied!"
          />
        </div>
      </div>
    </DialogContent>
  );
}
