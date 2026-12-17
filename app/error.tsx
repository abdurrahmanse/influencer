"use client";

import { RotateCcw } from "lucide-react";
import { systemPagesContent } from "@/data/site";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { error } = systemPagesContent;
  return (
    <section className="flex min-h-dvh items-center pt-32">
      <Container className="text-center">
        <h1 className="font-display text-5xl font-medium">{error.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">{error.description}</p>
        <Button size="lg" className="mt-8" onClick={reset}>
          <RotateCcw /> {error.retryLabel}
        </Button>
      </Container>
    </section>
  );
}
