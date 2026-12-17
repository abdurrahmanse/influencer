"use client";

import { ArrowUp } from "lucide-react";
import { footerContent } from "@/data/site";
import { getLenis } from "@/shared/providers/smooth-scroll-provider";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0, { duration: 1.6 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className="group inline-flex items-center gap-2 font-semibold text-foreground"
    >
      {footerContent.backToTopLabel}
      <span className="glass grid size-9 place-items-center rounded-full transition-transform group-hover:-translate-y-1">
        <ArrowUp className="size-4" />
      </span>
    </button>
  );
}
