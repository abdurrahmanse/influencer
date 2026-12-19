import { Play } from "lucide-react";
import Link from "next/link";
import { linksPage, quickLinks } from "@/data/links";
import { videos } from "@/data/videos";
import { NewsletterForm } from "@/modules/newsletter/components/newsletter-form";
import { AuroraBackdrop } from "@/shared/components/aurora-backdrop";
import { formatCompact } from "@/shared/lib/format";
import { ArtImage } from "@/shared/ui/art-image";
import { Badge } from "@/shared/ui/badge";
import { Card } from "@/shared/ui/card";
import { Container } from "@/shared/ui/container";
import { BioLinkCard } from "./bio-link-card";
import { BioProfileHeader } from "./bio-profile-header";

export function BioHub() {
  const latest = videos[0];

  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44">
      <AuroraBackdrop opacity="medium" />
      <Container className="relative max-w-xl">
        <BioProfileHeader />

        <Link href="/videos" className="group mt-10 block">
          <Card variant="strong" className="overflow-hidden border-gradient p-2">
            <div className="relative aspect-video overflow-hidden rounded-2xl">
              <ArtImage
                src={latest.image}
                seed={latest.art.seed}
                variant={latest.art.variant}
                alt={latest.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <Badge variant="glass" className="absolute top-3 left-3 text-white">
                <Play className="fill-current" /> {linksPage.newReleaseBadge}
              </Badge>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="font-display text-xl font-medium">{latest.title}</p>
                <p className="text-xs text-white/75">
                  {formatCompact(latest.views)} views · {latest.duration}
                </p>
              </div>
            </div>
          </Card>
        </Link>

        <div className="mt-6 space-y-3">
          {quickLinks.map((item) => (
            <BioLinkCard key={item.href} {...item} />
          ))}
        </div>

        <Card variant="strong" className="mt-8 gap-4 p-6 text-center">
          <h2 className="font-display text-2xl font-medium">{linksPage.newsletterTitle}</h2>
          <p className="text-sm text-muted-foreground">{linksPage.newsletterDescription}</p>
          <NewsletterForm />
        </Card>
      </Container>
    </section>
  );
}
