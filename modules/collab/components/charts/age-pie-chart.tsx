"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ageGroups } from "@/data/collab";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { chartTooltipStyle } from "./chart-config";

export function AgePieChart({ palette }: { palette: readonly string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Age range</CardTitle>
        <CardDescription>Share of total audience (%)</CardDescription>
      </CardHeader>
      <CardContent className="pb-6">
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <PieChart>
              <Pie
                data={ageGroups as unknown as object[]}
                dataKey="value"
                nameKey="name"
                innerRadius="58%"
                outerRadius="90%"
                paddingAngle={4}
                stroke="none"
              >
                {ageGroups.map((g, i) => (
                  <Cell key={g.name} fill={palette[i]} />
                ))}
              </Pie>
              <Tooltip contentStyle={chartTooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="mt-2 grid grid-cols-2 gap-2 text-sm">
          {ageGroups.map((g, i) => (
            <li key={g.name} className="flex items-center gap-2 text-muted-foreground">
              <span className="size-3 rounded-full" style={{ background: palette[i] }} />
              {g.name} <span className="ml-auto font-semibold text-foreground">{g.value}%</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
