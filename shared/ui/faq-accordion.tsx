"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/shared/lib/cn";

type Item = { id: string; question: string; answer: string };

export function FaqAccordion({ items, className }: { items: readonly Item[]; className?: string }) {
  return (
    <AccordionPrimitive.Root type="single" collapsible className={cn("space-y-3", className)}>
      {items.map((item) => (
        <AccordionPrimitive.Item
          key={item.id}
          value={item.id}
          className="glass overflow-hidden rounded-2xl data-[state=open]:border-primary/50"
        >
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-semibold">
              {item.question}
              <ChevronDown className="size-5 shrink-0 text-primary transition-transform duration-300 group-data-[state=open]:rotate-180" />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-[collapse_0.25s_ease-out] data-[state=open]:animate-[expand_0.3s_ease-out]">
            <p className="px-6 pb-6 leading-relaxed text-muted-foreground">{item.answer}</p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
