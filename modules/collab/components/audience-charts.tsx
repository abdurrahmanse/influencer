"use client";

import { useThemeColors } from "@/shared/theme/use-theme-colors";
import { AgePieChart } from "./charts/age-pie-chart";
import { CountriesBarChart } from "./charts/countries-bar-chart";
import { GrowthAreaChart } from "./charts/growth-area-chart";

export function AudienceCharts() {
  const c = useThemeColors();
  const palette = [c.primary, c.brand2, c.brand3, c.brand4];

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <GrowthAreaChart palette={palette} />
      <AgePieChart palette={palette} />
      <CountriesBarChart palette={palette} />
    </div>
  );
}
