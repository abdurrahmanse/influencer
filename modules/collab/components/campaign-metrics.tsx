import { campaignKpis } from "@/data/collab";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { Progress } from "@/shared/ui/progress";

export function CampaignMetrics() {
  return (
    <Card className="mt-5">
      <CardHeader>
        <CardTitle>Campaign Performance Benchmarks</CardTitle>
        <CardDescription>
          Verified creator averages across sponsored films and editorial integrations
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 pb-8 md:grid-cols-2">
        {campaignKpis.map((item) => (
          <div key={item.label} className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-semibold">{item.label}</p>
              <span className="font-display text-2xl font-semibold text-primary">{item.display}</span>
            </div>
            <Progress value={item.value} aria-label={item.label} />
            <p className="text-xs text-muted-foreground">{item.note}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
