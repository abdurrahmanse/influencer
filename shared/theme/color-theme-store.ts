"use client";

import { create } from "zustand";
import {
  COLOR_THEME_KEY,
  DEFAULT_COLOR_THEME,
  isColorTheme,
  type ColorThemeId,
} from "./themes";

type ColorThemeState = {
  colorTheme: ColorThemeId;
  setColorTheme: (id: ColorThemeId) => void;
  /** Sync store with whatever the pre-hydration script applied to <html>. */
  hydrate: () => void;
};

function apply(id: ColorThemeId) {
  document.documentElement.dataset.theme = id;
  try {
    localStorage.setItem(COLOR_THEME_KEY, id);
  } catch {
    /* storage unavailable */
  }
}

export const useColorTheme = create<ColorThemeState>((set) => ({
  colorTheme: DEFAULT_COLOR_THEME,
  setColorTheme: (id) => {
    apply(id);
    set({ colorTheme: id });
  },
  hydrate: () => {
    const current = document.documentElement.dataset.theme;
    if (isColorTheme(current)) set({ colorTheme: current });
  },
}));
