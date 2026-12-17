"use client";

import { cn } from "@/shared/lib/cn";

type Option<T extends string> = T | { value: T; label: string };

type ChoicePillsProps<T extends string> = {
  options: readonly Option<T>[];
  value: T | undefined;
  onChange: (value: T | undefined) => void;
  ariaLabel: string;
  allowDeselect?: boolean;
  size?: "sm" | "md";
  tone?: "primary" | "brand2";
  className?: string;
};

/** Accessible pill radio selector reused across Contact topics/budgets, Video platform, and Theme radius. */
export function ChoicePills<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  allowDeselect = false,
  size = "md",
  tone = "primary",
  className,
}: ChoicePillsProps<T>) {
  return (
    <div role="radiogroup" aria-label={ariaLabel} className={cn("flex flex-wrap gap-2", className)}>
      {options.map((raw) => {
        const opt = typeof raw === "string" ? { value: raw, label: raw } : raw;
        const selected = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(allowDeselect && selected ? undefined : opt.value)}
            className={cn(
              "rounded-full border font-semibold transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40",
              size === "sm" ? "px-3.5 py-1.5 text-xs" : "px-4 py-2 text-sm",
              selected
                ? tone === "brand2"
                  ? "border-transparent bg-brand-2 text-primary-foreground"
                  : "border-transparent bg-primary text-primary-foreground shadow-lg"
                : "glass text-muted-foreground hover:text-foreground",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
