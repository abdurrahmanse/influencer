import type { LucideIcon } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { Card } from "@/shared/ui/card";

type InfoTileProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  tone?: "primary" | "violet";
  bare?: boolean;
  className?: string;
};

/** Icon + uppercase label + bold value block used in Travel facts and Contact details. */
export function InfoTile({
  icon: Icon,
  label,
  value,
  href,
  tone = "primary",
  bare = false,
  className,
}: InfoTileProps) {
  const inner = (
    <>
      <span
        className={cn(
          "grid size-12 shrink-0 place-items-center rounded-2xl",
          tone === "violet" ? "bg-brand-3/15 text-brand-3" : "bg-primary/15 text-primary",
        )}
      >
        <Icon className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold tracking-widest text-muted-foreground uppercase">
          {label}
        </span>
        <span className="block truncate font-semibold">{value}</span>
      </span>
    </>
  );

  if (bare) {
    return href ? (
      <a
        href={href}
        className={cn("flex items-center gap-4 transition-colors hover:text-primary", className)}
      >
        {inner}
      </a>
    ) : (
      <div className={cn("flex items-center gap-4", className)}>{inner}</div>
    );
  }

  return (
    <Card className={cn("flex-row items-center gap-4 p-5", className)}>
      {href ? (
        <a href={href} className="flex w-full items-center gap-4 hover:text-primary">
          {inner}
        </a>
      ) : (
        inner
      )}
    </Card>
  );
}
