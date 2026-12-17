"use client";

import { Download, FileText, Printer } from "lucide-react";
import { toast } from "sonner";
import { mediaKitContent, packages } from "@/data/collab";
import { headlineStats, site, socials } from "@/data/site";
import { SocialLinks } from "@/shared/components/social-links";
import { StatCard } from "@/shared/components/stat-card";
import { formatCompact } from "@/shared/lib/format";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { Separator } from "@/shared/ui/separator";

export function MediaKitDialog() {
  const handleDownloadSummary = () => {
    const content = [
      `${site.name} (${site.handle}) — Official Media Kit ${site.year}`,
      `Tagline: ${site.tagline}`,
      `Contact: ${site.email} | Location: ${site.location}`,
      "",
      "HEADLINE METRICS",
      ...headlineStats.map((s) => `- ${s.label}: ${s.value}${s.suffix}`),
      "",
      "CHANNELS",
      ...socials.map((s) => `- ${s.label}: ${formatCompact(s.followers)} followers`),
      "",
      "PARTNERSHIP PACKAGES",
      ...packages.map((p) => `- ${p.name} (${p.price}): ${p.blurb}`),
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = mediaKitContent.downloadFilename;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Media kit summary downloaded!");
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="lg" variant="glass">
          <Download /> {mediaKitContent.triggerLabel}
        </Button>
      </DialogTrigger>

      <DialogContent className="w-[min(94vw,46rem)] p-6 sm:p-8">
        <div className="space-y-6">
          <div>
            <Badge className="mb-3">
              {mediaKitContent.badgePrefix} · {site.year}
            </Badge>
            <DialogTitle className="text-3xl">{site.name}</DialogTitle>
            <DialogDescription className="mt-1 text-base">
              {site.handle} · {site.tagline}
            </DialogDescription>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {headlineStats.map((s) => (
              <StatCard
                key={s.label}
                label={s.label}
                value={s.value}
                suffix={s.suffix}
                decimals={"decimals" in s ? s.decimals : 0}
                size="sm"
              />
            ))}
          </div>

          <Separator />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-bold tracking-[0.2em] text-subtle uppercase">
                {mediaKitContent.channelsHeading}
              </p>
              <SocialLinks variant="rows" />
            </div>

            <div>
              <p className="mb-2 text-xs font-bold tracking-[0.2em] text-subtle uppercase">
                {mediaKitContent.demographicsHeading}
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {mediaKitContent.demographics.map((item) => (
                  <li key={item.label} className="rounded-xl border px-3 py-2">
                    {item.label}: <strong className="text-foreground">{item.value}</strong>
                  </li>
                ))}
                <li className="rounded-xl border px-3 py-2">
                  Direct booking email: <strong className="text-foreground">{site.email}</strong>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button onClick={() => window.print()}>
              <Printer /> Print / Save as PDF
            </Button>
            <Button variant="outline" onClick={handleDownloadSummary}>
              <FileText /> Download Summary (.txt)
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
