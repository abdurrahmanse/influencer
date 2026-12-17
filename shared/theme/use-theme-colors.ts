"use client";

import { useSyncExternalStore } from "react";

export type ThemeColors = {
  primary: string;
  brand2: string;
  brand3: string;
  brand4: string;
  background: string;
};

const FALLBACK: ThemeColors = {
  primary: "#ff5a3c",
  brand2: "#ff9f1c",
  brand3: "#8b5cf6",
  brand4: "#14b8a6",
  background: "#0b0710",
};

let cache: ThemeColors = FALLBACK;
let cacheKey = "";

function read(): ThemeColors {
  const root = document.documentElement;
  const style = getComputedStyle(root);
  const next = {
    primary: style.getPropertyValue("--primary").trim() || FALLBACK.primary,
    brand2: style.getPropertyValue("--brand-2").trim() || FALLBACK.brand2,
    brand3: style.getPropertyValue("--brand-3").trim() || FALLBACK.brand3,
    brand4: style.getPropertyValue("--brand-4").trim() || FALLBACK.brand4,
    background: style.getPropertyValue("--background").trim() || FALLBACK.background,
  };
  const key = Object.values(next).join("|");
  if (key !== cacheKey) {
    cacheKey = key;
    cache = next;
  }
  return cache;
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-theme"],
  });
  return () => observer.disconnect();
}

/** Live design-token colors for canvas/WebGL/chart code that can't use CSS vars directly. */
export function useThemeColors(): ThemeColors {
  return useSyncExternalStore(subscribe, read, () => FALLBACK);
}
