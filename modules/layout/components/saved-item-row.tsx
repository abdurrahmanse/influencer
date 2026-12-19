"use client";

import type { LucideIcon } from "lucide-react";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/shared/ui/button";

type SavedItemRowProps = {
  href: string;
  eyebrow: string;
  title: string;
  icon: LucideIcon;
  onRemove: () => void;
};

export function SavedItemRow({ href, eyebrow, title, icon: Icon, onRemove }: SavedItemRowProps) {
  return (
    <div className="glass flex items-center justify-between gap-3 rounded-2xl p-3.5">
      <Link href={href} className="min-w-0 flex-1 hover:text-primary">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-primary uppercase">
          <Icon className="size-3" /> {eyebrow}
        </p>
        <p className="truncate font-semibold">{title}</p>
      </Link>
      <Button variant="ghost" size="icon" onClick={onRemove} aria-label={`Remove ${title}`}>
        <Trash2 className="size-4" />
      </Button>
    </div>
  );
}
