"use client";

import { Laptop, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useIsClient } from "usehooks-ts";
import { cn } from "@/shared/lib/cn";
import { modes } from "@/shared/theme/themes";

const modeIcons = { light: Sun, dark: Moon, system: Laptop } as const;

export function ModeSelector() {
  const { theme = "dark", setTheme } = useTheme();
  const isClient = useIsClient();
  const activeMode = isClient ? theme : "dark";

  return (
    <div>
      <p className="mb-3 text-[11px] font-semibold tracking-[0.22em] text-subtle uppercase">Appearance</p>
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
  );
}
