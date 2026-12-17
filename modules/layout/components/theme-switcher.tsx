"use client";

import { Check, Copy, Laptop, Moon, Palette, RotateCcw, Sparkles, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";
import { toast } from "sonner";
import { useIsClient } from "usehooks-ts";
import { cn } from "@/shared/lib/cn";
import { useColorTheme } from "@/shared/theme/color-theme-store";
import {
  colorThemes,
  fontPairings,
  modes,
  radiusScales,
  surfaceStyles,
} from "@/shared/theme/themes";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { Separator } from "@/shared/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/ui/sheet";
import { Switch } from "@/shared/ui/switch";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";

const modeIcons = { light: Sun, dark: Moon, system: Laptop } as const;

/** Multi-dimensional Theme Studio drawer: Mode, Palette, Typography, Surface, Radius & Grain. */
export function ThemeSwitcher() {
  const { theme = "dark", setTheme } = useTheme();
  const isClient = useIsClient();
  const [copied, setCopied] = useState(false);

  const {
    colorTheme,
    fontPairing,
    surfaceStyle,
    radiusScale,
    grainEnabled,
    setColorTheme,
    setFontPairing,
    setSurfaceStyle,
    setRadiusScale,
    setGrainEnabled,
    resetTheme,
    getThemeCssSnippet,
  } = useColorTheme();

  const activeMode = isClient ? theme : "dark";
  const activePalette = colorThemes.find((t) => t.id === colorTheme) ?? colorThemes[0];

  const handleCopyCss = async () => {
    try {
      await navigator.clipboard.writeText(getThemeCssSnippet());
      setCopied(true);
      toast.success("Theme CSS tokens copied!", {
        description: `${activePalette.label} · ${fontPairing} · ${surfaceStyle}`,
      });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy to clipboard.");
    }
  };

  return (
    <Sheet>
      <Tooltip>
        <TooltipTrigger asChild>
          <SheetTrigger
            aria-label="Open Theme Studio"
            className="glass relative grid size-11 place-items-center rounded-full outline-none transition-transform hover:scale-105 focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <Palette className="size-5" />
            <span
              className="absolute right-1.5 bottom-1.5 size-2.5 rounded-full ring-2 ring-background"
              style={{ background: activePalette.swatch[0] }}
            />
          </SheetTrigger>
        </TooltipTrigger>
        <TooltipContent>Theme Studio</TooltipContent>
      </Tooltip>

      <SheetContent side="right" className="gap-0 p-0">
        <SheetHeader className="border-b pr-14">
          <div className="flex items-center gap-2">
            <Badge variant="default">
              <Sparkles /> Studio
            </Badge>
          </div>
          <SheetTitle>Theme Customizer</SheetTitle>
          <SheetDescription>
            Live-preview color palettes, typography, surface material and geometry.
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 px-6 py-5">
          <div className="space-y-6 pb-4">
            {/* Appearance Mode */}
            <div>
              <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-subtle uppercase">
                Appearance
              </p>
              <div className="grid grid-cols-3 gap-2">
                {modes.map((m) => {
                  const Icon = modeIcons[m.id];
                  const selected = activeMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setTheme(m.id)}
                      aria-pressed={selected}
                      className={cn(
                        "flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all",
                        selected
                          ? "border-primary bg-primary/15 text-foreground"
                          : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
                      )}
                    >
                      <Icon className="size-4" />
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <Separator />

            {/* Color Palettes */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[11px] font-bold tracking-[0.22em] text-subtle uppercase">
                  Color Palette
                </p>
                <span className="text-xs font-semibold text-primary">{activePalette.label}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {colorThemes.map((t) => {
                  const selected = t.id === colorTheme;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setColorTheme(t.id)}
                      aria-pressed={selected}
                      className={cn(
                        "flex flex-col gap-2 rounded-2xl border p-3 text-left transition-all",
                        selected
                          ? "border-primary bg-primary/10 shadow-sm"
                          : "border-border hover:border-primary/40",
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex -space-x-1.5">
                          {t.swatch.map((c) => (
                            <span
                              key={c}
                              className="size-4 rounded-full ring-2 ring-popover"
                              style={{ background: c }}
                            />
                          ))}
                        </span>
                        {selected && <Check className="size-4 text-primary" />}
                      </div>
                      <div>
                        <p className="text-sm font-semibold leading-tight">{t.label}</p>
                        <p className="text-[11px] text-muted-foreground">{t.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <Separator />

            {/* Typography Pairing */}
            <div>
              <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-subtle uppercase">
                Typography
              </p>
              <div className="space-y-2">
                {fontPairings.map((f) => {
                  const selected = f.id === fontPairing;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFontPairing(f.id)}
                      aria-pressed={selected}
                      className={cn(
                        "flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all",
                        selected
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/40",
                      )}
                    >
                      <div>
                        <p className="text-lg font-medium leading-tight" style={{ fontFamily: f.displayFamily }}>
                          {f.label}
                        </p>
                        <p className="text-xs text-muted-foreground" style={{ fontFamily: f.sansFamily }}>
                          {f.description}
                        </p>
                      </div>
                      <span
                        className="text-2xl font-semibold text-primary"
                        style={{ fontFamily: f.displayFamily }}
                      >
                        Aa
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <Separator />

            {/* Surface Material */}
            <div>
              <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-subtle uppercase">
                Surface System
              </p>
              <div className="space-y-2">
                {surfaceStyles.map((s) => {
                  const selected = s.id === surfaceStyle;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSurfaceStyle(s.id)}
                      aria-pressed={selected}
                      className={cn(
                        "flex w-full items-center justify-between rounded-2xl border px-4 py-2.5 text-left transition-all",
                        selected
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/40",
                      )}
                    >
                      <div>
                        <p className="text-sm font-semibold">{s.label}</p>
                        <p className="text-xs text-muted-foreground">{s.description}</p>
                      </div>
                      {selected && <Check className="size-4 text-primary" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <Separator />

            {/* Corner Radius & Film Grain */}
            <div className="space-y-4">
              <div>
                <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-subtle uppercase">
                  Corner Radius
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {radiusScales.map((r) => {
                    const selected = r.id === radiusScale;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setRadiusScale(r.id)}
                        aria-pressed={selected}
                        className={cn(
                          "rounded-xl border px-3 py-2 text-xs font-semibold transition-all",
                          selected
                            ? "border-primary bg-primary/15 text-foreground"
                            : "border-border text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {r.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border px-4 py-3">
                <div>
                  <p className="text-sm font-semibold">Cinema Film Grain</p>
                  <p className="text-xs text-muted-foreground">Subtle 35mm texture overlay</p>
                </div>
                <Switch
                  checked={grainEnabled}
                  onCheckedChange={setGrainEnabled}
                  aria-label="Toggle film grain overlay"
                />
              </div>
            </div>
          </div>
        </ScrollArea>

        <SheetFooter className="flex-row gap-2 border-t">
          <Button variant="outline" size="sm" className="flex-1" onClick={handleCopyCss}>
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied" : "Copy CSS"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              resetTheme();
              toast.info("Theme reset to defaults.");
            }}
          >
            <RotateCcw /> Reset
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
