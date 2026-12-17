import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]",
  {
    variants: {
      tone: {
        glass: "glass text-fg",
        accent: "bg-accent/15 text-accent",
        violet: "bg-accent-3/15 text-accent-3",
        teal: "bg-accent-4/15 text-accent-4",
        amber: "bg-accent-2/20 text-accent-2",
      },
    },
    defaultVariants: { tone: "glass" },
  },
);

type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ tone, className, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
