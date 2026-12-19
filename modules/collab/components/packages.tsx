import { Check } from "lucide-react";
import Link from "next/link";
import { packages } from "@/data/collab";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";
import { TiltCard } from "@/shared/ui/tilt-card";

export function Packages() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {packages.map((pkg, i) => (
        <Reveal key={pkg.id} delay={i * 0.1}>
          <TiltCard max={5}>
            <Card
              variant={pkg.highlighted ? "strong" : "glass"}
              className={`h-full ${pkg.highlighted ? "border-gradient" : ""}`}
            >
              <CardHeader className="pt-8">
                {pkg.highlighted && <Badge className="mb-2 w-fit">Most popular</Badge>}
                <CardTitle className="text-3xl">{pkg.name}</CardTitle>
                <CardDescription>{pkg.blurb}</CardDescription>
                <p className="mt-4 font-display text-4xl font-semibold text-gradient">{pkg.price}</p>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pb-8">
                <Button asChild variant={pkg.highlighted ? "default" : "outline"} className="w-full">
                  <Link href="/contact">Start a project</Link>
                </Button>
              </CardFooter>
            </Card>
          </TiltCard>
        </Reveal>
      ))}
    </div>
  );
}
