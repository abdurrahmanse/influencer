"use client";

import { CalendarClock, Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { site } from "@/shared/config/site";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";

const quarters = [
  { label: "Q1 2027", status: "Limited", tone: "amber" as const },
  { label: "Q2 2027", status: "Open", tone: "teal" as const },
  { label: "Q3 2027", status: "Open", tone: "teal" as const },
  { label: "Q4 2027", status: "Open", tone: "teal" as const },
] as const;

export function AvailabilityCard() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      toast.success("Email copied!", { description: site.email });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy email.");
    }
  };

  return (
    <Card className="gap-4 p-6">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-muted-foreground uppercase">
          <CalendarClock className="size-4 text-primary" /> Booking Calendar
        </p>
        <Button variant="ghost" size="sm" className="h-8 px-3 text-xs" onClick={handleCopyEmail}>
          {copied ? <Check /> : <Copy />}
          {copied ? "Copied" : "Copy email"}
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {quarters.map((q) => (
          <div key={q.label} className="flex items-center justify-between rounded-2xl border px-3.5 py-2.5">
            <span className="text-sm font-semibold">{q.label}</span>
            <Badge variant={q.tone}>{q.status}</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
