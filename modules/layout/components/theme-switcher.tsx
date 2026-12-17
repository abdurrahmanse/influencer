"use client";

import { Laptop, Moon, Palette, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useIsClient } from "usehooks-ts";
import { useColorTheme } from "@/shared/theme/color-theme-store";
import { colorThemes, modes } from "@/shared/theme/themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";

const modeIcons = { light: Sun, dark: Moon, system: Laptop } as const;

/** Mode (light/dark/system) + color-theme picker in one menu. */
export function ThemeSwitcher() {
  const { theme = "dark", setTheme } = useTheme();
  const { colorTheme, setColorTheme } = useColorTheme();
  const isClient = useIsClient();
  const activeMode = isClient ? theme : "dark";
  const active = colorThemes.find((t) => t.id === colorTheme) ?? colorThemes[0];

  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger
            aria-label="Customize theme"
            className="glass relative grid size-11 place-items-center rounded-full outline-none transition-transform hover:scale-105 focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <Palette className="size-5" />
            <span
              className="absolute right-1.5 bottom-1.5 size-2.5 rounded-full ring-2 ring-background"
              style={{ background: active.swatch[0] }}
            />
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent>Theme</TooltipContent>
      </Tooltip>

      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={activeMode} onValueChange={setTheme}>
          {modes.map((mode) => {
            const Icon = modeIcons[mode.id];
            return (
              <DropdownMenuRadioItem key={mode.id} value={mode.id}>
                <Icon className="size-4" />
                {mode.label}
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>

        <DropdownMenuSeparator />

        <DropdownMenuLabel>Color theme</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={colorTheme}
          onValueChange={(v) => setColorTheme(v as (typeof colorThemes)[number]["id"])}
        >
          {colorThemes.map((t) => (
            <DropdownMenuRadioItem key={t.id} value={t.id}>
              <span className="flex -space-x-1.5">
                {t.swatch.map((c) => (
                  <span key={c} className="size-4 rounded-full ring-2 ring-popover" style={{ background: c }} />
                ))}
              </span>
              <span className="flex flex-col leading-tight">
                <span>{t.label}</span>
                <span className="text-[11px] font-normal text-muted-foreground">{t.description}</span>
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
