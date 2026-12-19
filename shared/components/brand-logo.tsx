import { Sparkles } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/shared/lib/cn";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group flex shrink-0 items-center gap-2 font-display text-xl font-semibold tracking-tight",
        className,
      )}
    >
      <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-primary via-brand-2 to-brand-3 text-primary-foreground transition-transform duration-500 group-hover:rotate-180">
        <Sparkles className="size-4" />
      </span>
      {site.name}
    </Link>
  );
}
