"use client";

import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/shared/ui/accordion";
import { cn } from "@/shared/lib/cn";

type Item = { id: string; question: string; answer: string };

export function FaqAccordion({ items, className }: { items: readonly Item[]; className?: string }) {
  const [open, setOpen] = useState<string>("");
  return (
    <Accordion
      type="single"
      collapsible
      value={open}
      onValueChange={setOpen}
      className={cn("space-y-3", className)}
    >
      {items.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
