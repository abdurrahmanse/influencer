"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import type { ReactNode } from "react";
import { SmoothScrollProvider } from "./smooth-scroll-provider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
      <SmoothScrollProvider>{children}</SmoothScrollProvider>
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: "!glass-strong !rounded-2xl !text-foreground !font-sans",
        }}
      />
    </ThemeProvider>
  );
}
