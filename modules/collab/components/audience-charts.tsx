"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useThemeColors } from "@/shared/theme/use-theme-colors";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { ageGroups, growth, topCountries } from "../data";

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 16,
  color: "var(--popover-foreground)",
  fontSize: 13,
} as const;

export function AudienceCharts() {
  const c = useThemeColors();
  const palette = [c.primary, c.brand2, c.brand3, c.brand4];

  return (
    <div className="grid gap-5 lg:grid-cols-3">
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
                <XAxis dataKey="month" tickLine={false} axisLine={false} stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis tickLine={false} axisLine={false} stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "var(--border)" }} />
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
                <Tooltip contentStyle={tooltipStyle} />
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

      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle>Top countries</CardTitle>
          <CardDescription>Where the community watches from (%)</CardDescription>
        </CardHeader>
        <CardContent className="pb-6">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <BarChart data={topCountries as unknown as object[]} layout="vertical" margin={{ left: 24, right: 16 }}>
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
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--accent)" }} />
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
    </div>
  );
}
