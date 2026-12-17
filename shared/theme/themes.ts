export const COLOR_THEME_KEY = "aria-color-theme";

export const colorThemes = [
  { id: "aurora", label: "Aurora", description: "Sunset coral & amber", swatch: ["#ff5a3c", "#ff9f1c", "#8b5cf6"] },
  { id: "ocean", label: "Ocean", description: "Deep sea cyan & indigo", swatch: ["#0ea5e9", "#22d3ee", "#6366f1"] },
  { id: "forest", label: "Forest", description: "Emerald & lime", swatch: ["#10b981", "#a3e635", "#0d9488"] },
  { id: "royal", label: "Royal", description: "Violet & magenta", swatch: ["#a855f7", "#ec4899", "#6366f1"] },
  { id: "gold", label: "Gold", description: "Warm editorial gold", swatch: ["#d4a017", "#f97316", "#b45309"] },
] as const;

export type ColorThemeId = (typeof colorThemes)[number]["id"];

export const DEFAULT_COLOR_THEME: ColorThemeId = "aurora";

export const isColorTheme = (value: unknown): value is ColorThemeId =>
  colorThemes.some((t) => t.id === value);

export const modes = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "system", label: "System" },
] as const;
