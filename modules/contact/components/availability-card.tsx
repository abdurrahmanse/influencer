"use client";

import { CalendarClock } from "lucide-react";
import { bookingAvailability, contactPage } from "@/data/contact";
import { site } from "@/data/site";
import { CopyButton } from "@/shared/components/copy-button";
import { Badge } from "@/shared/ui/badge";
import { Card } from "@/shared/ui/card";

export function AvailabilityCard() {
  return (
    <Card className="gap-4 p-6">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
          <CalendarClock className="size-4 text-primary" /> {contactPage.calendarHeading}
        </p>
        <CopyButton
          variant="ghost"
          size="sm"
          className="h-8 px-3 text-xs"
          text={site.email}
          label="Copy email"
          toastTitle="Email copied!"
          toastDescription={site.email}
        />
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {bookingAvailability.map((q) => (
          <div key={q.label} className="flex items-center justify-between rounded-2xl border px-3.5 py-2.5">
            <span className="text-sm font-semibold">{q.label}</span>
            <Badge variant={q.tone}>{q.status}</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
