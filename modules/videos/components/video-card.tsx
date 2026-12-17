"use client";

import { Bookmark, Check, Copy, ExternalLink, Eye, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useIsClient } from "usehooks-ts";
import { cn } from "@/shared/lib/cn";
import { formatCompact, formatDate } from "@/shared/lib/format";
import { useBookmarksStore } from "@/shared/store/bookmarks-store";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/shared/ui/dialog";
import { Progress } from "@/shared/ui/progress";
import { FacebookIcon, YoutubeIcon } from "@/shared/ui/social-icons";
import type { Video } from "../data";

const chapters = [
  { label: "00:00 Intro", progress: 4 },
  { label: "04:15 Arrival", progress: 28 },
  { label: "11:40 Golden Hour", progress: 64 },
  { label: "18:20 Epilogue", progress: 88 },
] as const;

export function VideoCard({ video, className }: { video: Video; className?: string }) {
  const PlatformIcon = video.platform === "youtube" ? YoutubeIcon : FacebookIcon;
  const isClient = useIsClient();
  const { videoSlugs, toggleVideo } = useBookmarksStore();
  const saved = isClient && videoSlugs.includes(video.slug);

  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(12);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open || !playing) return;
    const id = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : Math.min(100, p + 1.5)));
    }, 350);
    return () => window.clearInterval(id);
  }, [open, playing]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/videos#${video.slug}`);
      setCopied(true);
      toast.success("Film link copied!");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy link.");
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setPlaying(false);
      }}
    >
      <div className={cn("group relative", className)}>
        <DialogTrigger asChild>
          <button
            type="button"
            data-cursor="play"
            className="block w-full text-left outline-none"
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

        <button
          type="button"
          onClick={() => {
            toggleVideo(video.slug);
            toast(saved ? "Removed from saved films" : "Film saved to your board", {
              description: video.title,
            });
          }}
          aria-label={saved ? `Unsave ${video.title}` : `Save ${video.title}`}
          className={cn(
            "glass absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-full text-white transition-transform hover:scale-110",
            saved && "bg-primary text-primary-foreground",
          )}
        >
          <Bookmark className={cn("size-4", saved && "fill-current")} />
        </button>
      </div>

      <DialogContent className="w-[min(94vw,60rem)]">
        <div className="relative aspect-video w-full overflow-hidden bg-black">
          <ArtImage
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
              {playing ? <Pause className="size-8 fill-current" /> : <Play className="ml-1 size-8 fill-current" />}
            </span>
          </button>

          <div className="absolute inset-x-0 bottom-0 space-y-3 p-4 sm:p-6">
            <Progress value={progress} aria-label="Preview playback progress" />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white">
              <div className="flex flex-wrap items-center gap-1.5">
                {chapters.map((ch) => (
                  <button
                    key={ch.label}
                    type="button"
                    onClick={() => {
                      setProgress(ch.progress);
                      setPlaying(true);
                    }}
                    className="rounded-full bg-white/15 px-2.5 py-1 font-medium backdrop-blur-md transition-colors hover:bg-primary"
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
            <Button
              variant="outline"
              onClick={() => {
                toggleVideo(video.slug);
              }}
            >
              <Bookmark className={cn(saved && "fill-current text-primary")} />
              {saved ? "Saved" : "Save film"}
            </Button>
            <Button variant="ghost" onClick={handleCopy}>
              {copied ? <Check /> : <Copy />}
              {copied ? "Copied" : "Copy link"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
