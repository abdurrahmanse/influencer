"use client";

import { useEffect, type ReactNode } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useColorTheme } from "./color-theme-store";

/** Single entry point for theming: mode (next-themes) + color theme (data-theme). */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const hydrate = useColorTheme((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  );
}
