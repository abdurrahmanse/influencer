"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { growth } from "@/data/collab";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { chartTooltipStyle } from "./chart-config";

export function GrowthAreaChart({ palette }: { palette: readonly string[] }) {
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Audience growth</CardTitle>
        <CardDescription>Followers in millions, last 12 months</CardDescription>
      </CardHeader>
      <CardContent className="pb-6">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <AreaChart data={growth as unknown as object[]} margin={{ left: -20, right: 8, top: 8 }}>
              <defs>
                {(["youtube", "facebook", "instagram"] as const).map((key, i) => (
                  <linearGradient key={key} id={`g-${key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={palette[i]} stopOpacity={0.55} />
                    <stop offset="100%" stopColor={palette[i]} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid stroke="var(--border)" vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                stroke="var(--muted-foreground)"
                fontSize={12}
              />
              <YAxis tickLine={false} axisLine={false} stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={chartTooltipStyle} cursor={{ stroke: "var(--border)" }} />
              {(["youtube", "facebook", "instagram"] as const).map((key, i) => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={palette[i]}
                  strokeWidth={2.5}
                  fill={`url(#g-${key})`}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <ul className="mt-4 flex flex-wrap gap-5 text-sm">
          {["YouTube", "Facebook", "Instagram"].map((label, i) => (
            <li key={label} className="flex items-center gap-2 text-muted-foreground">
              <span className="size-3 rounded-full" style={{ background: palette[i] }} /> {label}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
