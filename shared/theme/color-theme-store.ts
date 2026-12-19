"use client";

import { create } from "zustand";
import {
  COLOR_THEME_KEY,
  DEFAULT_COLOR_THEME,
  DEFAULT_RADIUS_SCALE,
  DEFAULT_SURFACE_STYLE,
  FONT_FAMILY,
  GRAIN_KEY,
  RADIUS_THEME_KEY,
  SURFACE_THEME_KEY,
  colorThemes,
  isColorTheme,
  isRadiusScale,
  isSurfaceStyle,
  radiusScales,
  type ColorThemeId,
  type RadiusScaleId,
  type SurfaceStyleId,
} from "./themes";

type ColorThemeState = {
  colorTheme: ColorThemeId;
  surfaceStyle: SurfaceStyleId;
  radiusScale: RadiusScaleId;
  grainEnabled: boolean;
  setColorTheme: (id: ColorThemeId) => void;
  setSurfaceStyle: (id: SurfaceStyleId) => void;
  setRadiusScale: (id: RadiusScaleId) => void;
  setGrainEnabled: (enabled: boolean) => void;
  resetTheme: () => void;
  getThemeCssSnippet: () => string;
  /** Sync store with whatever the pre-hydration script applied to <html>. */
  hydrate: () => void;
};

function persistValue(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
}

export const useColorTheme = create<ColorThemeState>((set, get) => ({
  colorTheme: DEFAULT_COLOR_THEME,
  surfaceStyle: DEFAULT_SURFACE_STYLE,
  radiusScale: DEFAULT_RADIUS_SCALE,
  grainEnabled: true,

  setColorTheme: (id) => {
    document.documentElement.dataset.theme = id;
    persistValue(COLOR_THEME_KEY, id);
    set({ colorTheme: id });
  },

  setSurfaceStyle: (id) => {
    document.documentElement.dataset.surface = id;
    persistValue(SURFACE_THEME_KEY, id);
    set({ surfaceStyle: id });
  },

  setRadiusScale: (id) => {
    document.documentElement.dataset.radius = id;
    persistValue(RADIUS_THEME_KEY, id);
    set({ radiusScale: id });
  },

  setGrainEnabled: (enabled) => {
    const val = enabled ? "on" : "off";
    document.documentElement.dataset.grain = val;
    persistValue(GRAIN_KEY, val);
    set({ grainEnabled: enabled });
  },

  resetTheme: () => {
    const root = document.documentElement;
    root.dataset.theme = DEFAULT_COLOR_THEME;
    root.dataset.surface = DEFAULT_SURFACE_STYLE;
    root.dataset.radius = DEFAULT_RADIUS_SCALE;
    root.dataset.grain = "on";
    persistValue(COLOR_THEME_KEY, DEFAULT_COLOR_THEME);
    persistValue(SURFACE_THEME_KEY, DEFAULT_SURFACE_STYLE);
    persistValue(RADIUS_THEME_KEY, DEFAULT_RADIUS_SCALE);
    persistValue(GRAIN_KEY, "on");
    set({
      colorTheme: DEFAULT_COLOR_THEME,
      surfaceStyle: DEFAULT_SURFACE_STYLE,
      radiusScale: DEFAULT_RADIUS_SCALE,
      grainEnabled: true,
    });
  },

  getThemeCssSnippet: () => {
    const { colorTheme, surfaceStyle, radiusScale, grainEnabled } = get();
    const palette = colorThemes.find((t) => t.id === colorTheme) ?? colorThemes[0];
    const radius = radiusScales.find((r) => r.id === radiusScale) ?? radiusScales[1];
    return `/* Aria Noor Theme Preset: ${palette.label} · ${surfaceStyle} */
:root {
  --primary: ${palette.swatch[0]};
  --brand-2: ${palette.swatch[1]};
  --brand-3: ${palette.swatch[2]};
  --radius: ${radius.value};
  --font-display: ${FONT_FAMILY};
  --font-sans: ${FONT_FAMILY};
  /* data-theme="${colorTheme}" data-surface="${surfaceStyle}" data-radius="${radiusScale}" data-grain="${grainEnabled ? "on" : "off"}" */
}`;
  },

  hydrate: () => {
    const d = document.documentElement.dataset;
    set({
      colorTheme: isColorTheme(d.theme) ? d.theme : DEFAULT_COLOR_THEME,
      surfaceStyle: isSurfaceStyle(d.surface) ? d.surface : DEFAULT_SURFACE_STYLE,
      radiusScale: isRadiusScale(d.radius) ? d.radius : DEFAULT_RADIUS_SCALE,
      grainEnabled: d.grain !== "off",
    });
  },
}));

export const useThemeSettings = useColorTheme;
