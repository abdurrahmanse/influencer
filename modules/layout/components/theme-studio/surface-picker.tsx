"use client";

import { Check } from "lucide-react";
import { ChoicePills } from "@/shared/components/choice-pills";
import { cn } from "@/shared/lib/cn";
import { useColorTheme } from "@/shared/theme/color-theme-store";
import { radiusScales, surfaceStyles } from "@/shared/theme/themes";
import { Separator } from "@/shared/ui/separator";
import { Switch } from "@/shared/ui/switch";

export function SurfacePicker() {
  const { surfaceStyle, radiusScale, grainEnabled, setSurfaceStyle, setRadiusScale, setGrainEnabled } =
    useColorTheme();

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-3 text-[11px] font-semibold tracking-[0.22em] text-subtle uppercase">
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
                  selected ? "border-primary bg-primary/10" : "border-border hover:border-primary/40",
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

      <div>
        <p className="mb-3 text-[11px] font-semibold tracking-[0.22em] text-subtle uppercase">
          Corner Radius
        </p>
        <ChoicePills
          ariaLabel="Corner radius scale"
          size="sm"
          options={radiusScales.map((r) => ({ value: r.id, label: r.label }))}
          value={radiusScale}
          onChange={(v) => v && setRadiusScale(v)}
        />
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
  );
}
