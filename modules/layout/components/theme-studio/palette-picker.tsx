"use client";

import { Check } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { useColorTheme } from "@/shared/theme/color-theme-store";
import { colorThemes } from "@/shared/theme/themes";

export function PalettePicker() {
  const colorTheme = useColorTheme((s) => s.colorTheme);
  const setColorTheme = useColorTheme((s) => s.setColorTheme);
  const activePalette = colorThemes.find((t) => t.id === colorTheme) ?? colorThemes[0];

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-subtle uppercase">Color Palette</p>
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
                selected ? "border-primary bg-primary/10 shadow-sm" : "border-border hover:border-primary/40",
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
  );
}
