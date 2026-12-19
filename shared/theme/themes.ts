export const COLOR_THEME_KEY = "aria-color-theme";
export const FONT_THEME_KEY = "aria-font-pairing";
export const SURFACE_THEME_KEY = "aria-surface-style";
export const RADIUS_THEME_KEY = "aria-radius-scale";
export const GRAIN_KEY = "aria-film-grain";

export const colorThemes = [
  {
    id: "aurora",
    label: "Aurora",
    description: "Sunset coral & amber",
    swatch: ["#ff5a3c", "#ff9f1c", "#8b5cf6"],
  },
  {
    id: "ocean",
    label: "Ocean",
    description: "Deep sea cyan & indigo",
    swatch: ["#0ea5e9", "#22d3ee", "#6366f1"],
  },
  { id: "forest", label: "Forest", description: "Emerald & lime", swatch: ["#10b981", "#a3e635", "#0d9488"] },
  { id: "royal", label: "Royal", description: "Violet & magenta", swatch: ["#a855f7", "#ec4899", "#6366f1"] },
  {
    id: "gold",
    label: "Gold",
    description: "Warm editorial gold",
    swatch: ["#d4a017", "#f97316", "#b45309"],
  },
  {
    id: "rose",
    label: "Obsidian Rose",
    description: "Editorial couture crimson",
    swatch: ["#e11d48", "#f59e0b", "#a855f7"],
  },
] as const;

export type ColorThemeId = (typeof colorThemes)[number]["id"];
export const DEFAULT_COLOR_THEME: ColorThemeId = "aurora";
export const isColorTheme = (value: unknown): value is ColorThemeId =>
  colorThemes.some((t) => t.id === value);

export const fontPairings = [
  {
    id: "editorial",
    label: "Editorial",
    description: "Fraunces + Manrope",
    displayFamily: '"Fraunces Variable", "Iowan Old Style", Georgia, serif',
    sansFamily: '"Manrope Variable", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: "runway",
    label: "Runway",
    description: "Playfair + Plus Jakarta",
    displayFamily: '"Playfair Display Variable", Georgia, serif',
    sansFamily: '"Plus Jakarta Sans Variable", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: "modernist",
    label: "Modernist",
    description: "Syne + DM Sans",
    displayFamily: '"Syne Variable", ui-sans-serif, sans-serif',
    sansFamily: '"DM Sans Variable", ui-sans-serif, system-ui, sans-serif',
  },
] as const;

export type FontPairingId = (typeof fontPairings)[number]["id"];
export const DEFAULT_FONT_PAIRING: FontPairingId = "editorial";
export const isFontPairing = (value: unknown): value is FontPairingId =>
  fontPairings.some((f) => f.id === value);

export const surfaceStyles = [
  { id: "glass", label: "Aurora Glass", description: "Translucent blur & depth" },
  { id: "minimal", label: "Swiss Minimal", description: "Crisp matte editorial cards" },
  { id: "luxe", label: "Haute Luxe", description: "High-contrast luminous borders" },
] as const;

export type SurfaceStyleId = (typeof surfaceStyles)[number]["id"];
export const DEFAULT_SURFACE_STYLE: SurfaceStyleId = "glass";
export const isSurfaceStyle = (value: unknown): value is SurfaceStyleId =>
  surfaceStyles.some((s) => s.id === value);

export const radiusScales = [
  { id: "sharp", label: "Sharp", value: "0.35rem" },
  { id: "soft", label: "Soft", value: "1rem" },
  { id: "pill", label: "Pill", value: "1.75rem" },
] as const;

export type RadiusScaleId = (typeof radiusScales)[number]["id"];
export const DEFAULT_RADIUS_SCALE: RadiusScaleId = "soft";
export const isRadiusScale = (value: unknown): value is RadiusScaleId =>
  radiusScales.some((r) => r.id === value);

export const modes = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "system", label: "System" },
] as const;
