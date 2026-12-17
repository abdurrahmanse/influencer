"use client";

import { motion } from "motion/react";
import { useId, type ReactNode } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/shared/ui/tabs";

type FilterTabsProps = {
  options: readonly { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
  children?: ReactNode;
  className?: string;
};

/** shadcn Tabs with a shared-layout sliding highlight. */
export function FilterTabs({ options, value, onValueChange, children, className }: FilterTabsProps) {
  const layoutId = useId();
  return (
    <Tabs value={value} onValueChange={onValueChange} className={className}>
      <TabsList>
        {options.map((option) => (
          <TabsTrigger key={option.value} value={option.value}>
            {option.value === value && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-brand-2"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative">{option.label}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {children}
    </Tabs>
  );
}
