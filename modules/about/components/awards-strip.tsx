import { Award } from "lucide-react";
import { awards } from "@/data/about";
import { Card } from "@/shared/ui/card";

export function AwardsStrip() {
  return (
    <Card variant="strong" className="grid gap-6 p-8 sm:grid-cols-3 sm:p-10">
      {awards.map((a) => (
        <div key={a} className="flex items-start gap-4">
          <Award className="mt-1 size-6 shrink-0 text-brand-2" />
          <p className="font-semibold">{a}</p>
        </div>
      ))}
    </Card>
  );
}
