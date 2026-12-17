"use client";

import { linksPage } from "@/data/links";
import { site } from "@/data/site";
import { CopyButton } from "@/shared/components/copy-button";
import { CreatorAvatar } from "@/shared/components/creator-avatar";
import { SocialLinks } from "@/shared/components/social-links";
import { Badge } from "@/shared/ui/badge";

export function BioProfileHeader() {
  return (
    <div className="flex flex-col items-center text-center">
      <CreatorAvatar size="lg" />

      <Badge variant="glass" className="mt-5 gap-2">
        <span className="size-2 rounded-full bg-brand-4" />
        {site.handle} · {site.location}
      </Badge>

      <h1 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl">{site.name}</h1>
      <p className="mt-2 max-w-md text-muted-foreground">{linksPage.bioSubtitle}</p>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        <SocialLinks variant="compact" />
        <CopyButton
          variant="glass"
          size="sm"
          text={() => window.location.href}
          label="Share"
          toastTitle="Bio link copied!"
        />
      </div>
    </div>
  );
}
