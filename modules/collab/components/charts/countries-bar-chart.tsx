"use client";

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { topCountries } from "@/data/collab";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { chartTooltipStyle } from "./chart-config";

export function CountriesBarChart({ palette }: { palette: readonly string[] }) {
  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle>Top countries</CardTitle>
        <CardDescription>Where the community watches from (%)</CardDescription>
      </CardHeader>
      <CardContent className="pb-6">
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <BarChart
              data={topCountries as unknown as object[]}
              layout="vertical"
              margin={{ left: 24, right: 16 }}
            >
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="country"
                tickLine={false}
                axisLine={false}
                width={110}
                stroke="var(--muted-foreground)"
                fontSize={13}
              />
              <Tooltip contentStyle={chartTooltipStyle} cursor={{ fill: "var(--accent)" }} />
              <Bar dataKey="share" radius={[0, 12, 12, 0]} barSize={22}>
                {topCountries.map((row, i) => (
                  <Cell key={row.country} fill={palette[i % palette.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
