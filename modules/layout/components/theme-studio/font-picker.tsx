"use client";

import { cn } from "@/shared/lib/cn";
import { useColorTheme } from "@/shared/theme/color-theme-store";
import { fontPairings } from "@/shared/theme/themes";

export function FontPicker() {
  const fontPairing = useColorTheme((s) => s.fontPairing);
  const setFontPairing = useColorTheme((s) => s.setFontPairing);

  return (
    <div>
      <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-subtle uppercase">Typography</p>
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
                selected ? "border-primary bg-primary/10" : "border-border hover:border-primary/40",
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
              <span className="text-2xl font-semibold text-primary" style={{ fontFamily: f.displayFamily }}>
                Aa
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
