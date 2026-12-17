"use client";

import { Download, FileText, Printer } from "lucide-react";
import { toast } from "sonner";
import { packages } from "@/modules/collab/data";
import { headlineStats, site, socials } from "@/shared/config/site";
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
    a.download = "aria-noor-media-kit-2026.txt";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Media kit summary downloaded!");
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="lg" variant="glass">
          <Download /> Preview &amp; Download Media Kit
        </Button>
      </DialogTrigger>

      <DialogContent className="w-[min(94vw,46rem)] p-6 sm:p-8">
        <div className="space-y-6">
          <div>
            <Badge className="mb-3">Official Press &amp; Media Kit · {site.year}</Badge>
            <DialogTitle className="text-3xl">{site.name}</DialogTitle>
            <DialogDescription className="mt-1 text-base">
              {site.handle} · {site.tagline}
            </DialogDescription>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {headlineStats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4">
                <p className="text-gradient font-display text-3xl font-medium">
                  {s.value}
                  {s.suffix}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>

          <Separator />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-bold tracking-[0.2em] text-subtle uppercase">
                Audience Channels
              </p>
              <ul className="space-y-2 text-sm">
                {socials.map((s) => (
                  <li key={s.id} className="flex items-center justify-between rounded-xl border px-3 py-2">
                    <span className="font-medium">{s.label}</span>
                    <span className="font-bold text-primary">{formatCompact(s.followers)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-2 text-xs font-bold tracking-[0.2em] text-subtle uppercase">
                Core Demographics
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="rounded-xl border px-3 py-2">
                  Primary age: <strong className="text-foreground">18–34 (73%)</strong>
                </li>
                <li className="rounded-xl border px-3 py-2">
                  Avg. watch-through: <strong className="text-foreground">62%</strong>
                </li>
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
