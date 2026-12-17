"use client";

import type { ReactNode } from "react";
import { Toaster } from "@/shared/ui/sonner";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { ThemeProvider } from "@/shared/theme/theme-provider";
import { SmoothScrollProvider } from "./smooth-scroll-provider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <TooltipProvider>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  );
}
