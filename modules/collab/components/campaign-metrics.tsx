import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { Progress } from "@/shared/ui/progress";

const kpis = [
  { label: "Average Watch-Through Rate", value: 62, display: "62%", note: "Long-form 15–25 min YouTube episodes" },
  { label: "Returning Viewers", value: 74, display: "74%", note: "Repeat monthly community watch ratio" },
  { label: "Sponsored Brand Recall Lift", value: 41, display: "+41%", note: "Measured across 2025–2026 travel campaigns" },
  { label: "Average Engagement Rate", value: 84, display: "8.4%", note: "Likes, saves & comments per 100 views" },
] as const;

export function CampaignMetrics() {
  return (
    <Card className="mt-5">
      <CardHeader>
        <CardTitle>Campaign Performance Benchmarks</CardTitle>
        <CardDescription>Verified creator averages across sponsored films and editorial integrations</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 pb-8 md:grid-cols-2">
        {kpis.map((item) => (
          <div key={item.label} className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-semibold">{item.label}</p>
              <span className="font-display text-2xl font-medium text-primary">{item.display}</span>
            </div>
            <Progress value={item.value} aria-label={item.label} />
            <p className="text-xs text-muted-foreground">{item.note}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
