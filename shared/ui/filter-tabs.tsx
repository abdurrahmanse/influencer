"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import { motion } from "motion/react";
import { useId, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type FilterTabsProps = {
  options: readonly { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
  children?: ReactNode;
  className?: string;
};

/** Pill filter tabs with a shared-layout sliding highlight. */
export function FilterTabs({ options, value, onValueChange, children, className }: FilterTabsProps) {
  const layoutId = useId();
  return (
    <TabsPrimitive.Root value={value} onValueChange={onValueChange} className={className}>
      <TabsPrimitive.List className="glass no-scrollbar inline-flex max-w-full gap-1 overflow-x-auto rounded-full p-1.5">
        {options.map((option) => {
          const active = option.value === value;
          return (
            <TabsPrimitive.Trigger
              key={option.value}
              value={option.value}
              className={cn(
                "relative rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
                active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {active && (
                <motion.span
                  layoutId={layoutId}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-brand-2"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">{option.label}</span>
            </TabsPrimitive.Trigger>
          );
        })}
      </TabsPrimitive.List>
      {children}
    </TabsPrimitive.Root>
  );
}
