import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";

type PagerLink = {
  href: string;
  label: string;
  title: string;
};

type PagerNavProps = {
  prev?: PagerLink;
  next?: PagerLink;
  className?: string;
};

/** Reusable Previous / Next editorial navigation strip for detail pages. */
export function PagerNav({ prev, next, className }: PagerNavProps) {
  if (!prev && !next) return null;

  return (
    <nav aria-label="Pagination" className={cn("grid gap-4 sm:grid-cols-2", className)}>
      {prev ? (
        <Link
          href={prev.href}
          className="glass group flex items-center gap-4 rounded-3xl p-6 transition-all hover:-translate-y-0.5 hover:border-primary/50"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/15 text-primary transition-transform group-hover:-translate-x-1">
            <ArrowLeft className="size-4" />
          </span>
          <span className="min-w-0">
            <span className="block text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              {prev.label}
            </span>
            <span className="mt-0.5 block truncate font-display text-xl font-bold">{prev.title}</span>
          </span>
        </Link>
      ) : (
        <div className="hidden sm:block" />
      )}

      {next && (
        <Link
          href={next.href}
          className="glass group flex items-center justify-end gap-4 rounded-3xl p-6 text-right transition-all hover:-translate-y-0.5 hover:border-primary/50"
        >
          <span className="min-w-0">
            <span className="block text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              {next.label}
            </span>
            <span className="mt-0.5 block truncate font-display text-xl font-bold">{next.title}</span>
          </span>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/15 text-primary transition-transform group-hover:translate-x-1">
            <ArrowRight className="size-4" />
          </span>
        </Link>
      )}
    </nav>
  );
}
