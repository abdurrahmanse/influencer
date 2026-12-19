import { cn } from "@/shared/lib/cn";
import { Card } from "@/shared/ui/card";
import { Counter } from "@/shared/ui/counter";
import { TiltCard } from "@/shared/ui/tilt-card";

type StatCardProps = {
  label: string;
  value: number;
  suffix?: string;
  decimals?: number;
  tilt?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
};

/** Animated metric card used in Home stats, Collab benchmarks, and Media Kit dialog. */
export function StatCard({
  label,
  value,
  suffix = "",
  decimals = 0,
  tilt = false,
  size = "md",
  className,
}: StatCardProps) {
  const card = (
    <Card
      className={cn(
        "h-full justify-between",
        size === "lg" && "gap-10 p-8",
        size === "md" && "gap-2 p-6",
        size === "sm" && "gap-1 p-4",
        className,
      )}
    >
      {size === "lg" && (
        <p className="text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase">{label}</p>
      )}
      <p
        className={cn(
          "text-gradient font-display font-semibold tracking-tighter",
          size === "lg" && "text-6xl sm:text-7xl",
          size === "md" && "text-5xl",
          size === "sm" && "text-3xl",
        )}
      >
        <Counter value={value} suffix={suffix} decimals={decimals} />
      </p>
      {size !== "lg" && (
        <p className={cn("text-muted-foreground", size === "sm" ? "text-xs" : "text-sm")}>{label}</p>
      )}
    </Card>
  );

  return tilt ? <TiltCard>{card}</TiltCard> : card;
}
