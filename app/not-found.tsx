import { Compass } from "lucide-react";
import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";

export default function NotFound() {
  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden pt-32 pb-20">
      <div className="bg-aurora pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative text-center">
        <Compass className="mx-auto mb-8 size-16 animate-spin-slow text-primary" />
        <p className="text-gradient font-display text-[clamp(6rem,22vw,16rem)] leading-none font-semibold tracking-tighter">404</p>
        <h1 className="mt-4 font-display text-4xl font-medium sm:text-5xl">You&apos;ve wandered off the map.</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">
          That page doesn&apos;t exist, but plenty of other places do.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/">Back home</Link>
          </Button>
          <Button asChild size="lg" variant="glass">
            <Link href="/travel">Explore journeys</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
