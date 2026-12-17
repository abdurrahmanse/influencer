"use client";

import { Palette, RotateCcw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { CopyButton } from "@/shared/components/copy-button";
import { useColorTheme } from "@/shared/theme/color-theme-store";
import { colorThemes } from "@/shared/theme/themes";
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
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";
import { FontPicker } from "./theme-studio/font-picker";
import { ModeSelector } from "./theme-studio/mode-selector";
import { PalettePicker } from "./theme-studio/palette-picker";
import { SurfacePicker } from "./theme-studio/surface-picker";

/** Multi-dimensional Theme Studio drawer: Mode, Palette, Typography, Surface, Radius & Grain. */
export function ThemeSwitcher() {
  const { colorTheme, fontPairing, surfaceStyle, resetTheme, getThemeCssSnippet } = useColorTheme();
  const activePalette = colorThemes.find((t) => t.id === colorTheme) ?? colorThemes[0];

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
          <Badge variant="default" className="w-fit">
            <Sparkles /> Studio
          </Badge>
          <SheetTitle>Theme Customizer</SheetTitle>
          <SheetDescription>
            Live-preview color palettes, typography, surface material and geometry.
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 px-6 py-5">
          <div className="space-y-6 pb-4">
            <ModeSelector />
            <Separator />
            <PalettePicker />
            <Separator />
            <FontPicker />
            <Separator />
            <SurfacePicker />
          </div>
        </ScrollArea>

        <SheetFooter className="flex-row gap-2 border-t">
          <CopyButton
            variant="outline"
            size="sm"
            className="flex-1"
            text={getThemeCssSnippet}
            label="Copy CSS"
            toastTitle="Theme CSS tokens copied!"
            toastDescription={`${activePalette.label} · ${fontPairing} · ${surfaceStyle}`}
          />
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
