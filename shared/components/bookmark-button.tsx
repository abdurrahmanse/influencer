"use client";

import { Bookmark } from "lucide-react";
import { toast } from "sonner";
import { useIsClient } from "usehooks-ts";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";

type BookmarkButtonProps = {
  saved: boolean;
  onToggle: () => void;
  itemLabel: string;
  itemType?: string;
  variant?: "floating" | "button";
  className?: string;
  size?: "sm" | "default";
};

/** Reusable bookmark toggle supporting floating icon overlay or standard button mode. */
export function BookmarkButton({
  saved,
  onToggle,
  itemLabel,
  itemType = "item",
  variant = "button",
  className,
  size = "sm",
}: BookmarkButtonProps) {
  const isClient = useIsClient();
  const isSaved = isClient && saved;

  const handleClick = () => {
    onToggle();
    toast(isSaved ? `Removed from saved ${itemType}s` : `Saved ${itemType} to your board`, {
      description: itemLabel,
    });
  };

  if (variant === "floating") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={isSaved ? `Unsave ${itemLabel}` : `Save ${itemLabel}`}
        aria-pressed={isSaved}
        className={cn(
          "glass grid size-9 place-items-center rounded-full text-white transition-transform hover:scale-110",
          isSaved && "bg-primary text-primary-foreground",
          className,
        )}
      >
        <Bookmark className={cn("size-4", isSaved && "fill-current")} />
      </button>
    );
  }

  return (
    <Button
      type="button"
      variant={isSaved ? "default" : "glass"}
      size={size}
      onClick={handleClick}
      aria-pressed={isSaved}
      className={className}
    >
      <Bookmark className={cn(isSaved && "fill-current")} />
      {isSaved ? "Saved" : "Save"}
    </Button>
  );
}
