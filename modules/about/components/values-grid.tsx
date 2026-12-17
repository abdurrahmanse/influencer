import { values } from "@/data/about";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";

export function ValuesGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {values.map((v, i) => (
        <Reveal key={v.title} delay={i * 0.08}>
          <Card className="h-full">
            <CardHeader>
              <span className="font-display text-5xl text-primary/40">0{i + 1}</span>
              <CardTitle>{v.title}</CardTitle>
            </CardHeader>
            <CardContent className="pb-8">
              <CardDescription className="text-base leading-relaxed">{v.text}</CardDescription>
            </CardContent>
          </Card>
        </Reveal>
      ))}
    </div>
  );
}
