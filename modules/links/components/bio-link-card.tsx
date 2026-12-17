import { ArrowUpRight, Backpack, BookOpen, Handshake, Map, Play, Send, Sparkles } from "lucide-react";
import Link from "next/link";
import type { QuickLinkIcon, QuickLinkItem } from "@/data/links";

const iconMap: Record<QuickLinkIcon, typeof Play> = {
  play: Play,
  sparkles: Sparkles,
  map: Map,
  backpack: Backpack,
  book: BookOpen,
  handshake: Handshake,
  send: Send,
};

export function BioLinkCard({ href, label, sub, icon }: QuickLinkItem) {
  const Icon = iconMap[icon];
  return (
    <Link
      href={href}
      className="glass group flex items-center justify-between gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50"
    >
      <div className="flex items-center gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="size-5" />
        </span>
        <div>
          <p className="font-semibold">{label}</p>
          <p className="text-xs text-muted-foreground">{sub}</p>
        </div>
      </div>
      <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
    </Link>
  );
}
