import { Compass } from "lucide-react";
import Link from "next/link";
import { systemPagesContent } from "@/data/site";
import { AuroraBackdrop } from "@/shared/components/aurora-backdrop";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";

export default function NotFound() {
  const { notFound } = systemPagesContent;
  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden pt-32 pb-20">
      <AuroraBackdrop opacity="medium" />
      <Container className="relative text-center">
        <Compass className="mx-auto mb-8 size-16 animate-spin-slow text-primary" />
        <p className="text-gradient font-display text-[clamp(6rem,22vw,16rem)] leading-none font-semibold tracking-tighter">
          {notFound.code}
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium sm:text-5xl">{notFound.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">{notFound.description}</p>
        <div className="mt-10 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href={notFound.primaryCta.href}>{notFound.primaryCta.label}</Link>
          </Button>
          <Button asChild size="lg" variant="glass">
            <Link href={notFound.secondaryCta.href}>{notFound.secondaryCta.label}</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
