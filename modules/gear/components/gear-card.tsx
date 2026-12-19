import { Feather, Sparkles } from "lucide-react";
import type { GearItem } from "@/data/gear";
import { Badge } from "@/shared/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";

export function GearCard({ item }: { item: GearItem }) {
  return (
    <Card className="h-full justify-between">
      <CardHeader>
        <div className="mb-2 flex items-center justify-between gap-2">
          <Badge variant={item.essential ? "default" : "glass"}>
            {item.essential ? <Sparkles /> : <Feather />}
            {item.essential ? "Core Essential" : item.category}
          </Badge>
          <span className="text-xs font-semibold tracking-wider text-muted-foreground">
            {item.weightGrams}g
          </span>
        </div>
        <CardTitle className="text-2xl">{item.name}</CardTitle>
        <CardDescription className="font-semibold text-primary/90">{item.spec}</CardDescription>
      </CardHeader>
      <CardContent className="pb-6">
        <p className="text-sm leading-relaxed text-muted-foreground">{item.why}</p>
      </CardContent>
    </Card>
  );
}
