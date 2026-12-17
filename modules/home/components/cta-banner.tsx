import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { Container, Section } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/reveal";

export function CtaBanner() {
  return (
    <Section className="pt-8">
      <Container>
        <Reveal variant="scale">
          <div className="border-gradient relative overflow-hidden rounded-[2.5rem] p-10 text-center sm:p-20">
            <div className="bg-aurora absolute inset-0 opacity-80" />
            <div className="glass-strong absolute inset-0" />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="font-display text-5xl leading-[1.02] font-medium tracking-tight text-balance sm:text-7xl">
                Let&apos;s make something <span className="text-gradient-animated italic">unforgettable.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
                Brand partnerships, speaking, productions and travel campaigns. Open for 2027 bookings.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Button asChild size="lg">
                  <Link href="/collab">
                    View media kit <ArrowUpRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="glass">
                  <Link href="/contact">Say hello</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
