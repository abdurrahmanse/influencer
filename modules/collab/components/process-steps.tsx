import { process } from "@/data/collab";
import { Card } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";

export function ProcessSteps() {
  return (
    <ol className="grid gap-5 md:grid-cols-4">
      {process.map((p, i) => (
        <Reveal as="li" key={p.step} delay={i * 0.1}>
          <Card className="h-full gap-3 p-6">
            <span className="font-display text-5xl font-medium text-primary/40">{p.step}</span>
            <h3 className="font-display text-2xl font-medium">{p.title}</h3>
            <p className="text-muted-foreground">{p.text}</p>
          </Card>
        </Reveal>
      ))}
    </ol>
  );
}
