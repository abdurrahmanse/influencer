"use client";

import { CheckCircle2, RotateCcw } from "lucide-react";
import { contactPage } from "@/data/contact";
import { Alert, AlertDescription, AlertTitle } from "@/shared/ui/alert";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

export type InquiryReceiptData = {
  refId: string;
  name: string;
  email: string;
  topic: string;
  budget?: string;
};

export function InquiryReceipt({
  receipt,
  onReset,
}: {
  receipt: InquiryReceiptData;
  onReset: () => void;
}) {
  return (
    <div className="space-y-6">
      <Alert variant="success" className="p-6">
        <CheckCircle2 />
        <AlertTitle className="font-display text-2xl font-medium">
          Inquiry received — {receipt.refId}
        </AlertTitle>
        <AlertDescription className="mt-2 space-y-3 text-base">
          <p>
            Thank you, <strong className="text-foreground">{receipt.name}</strong>. Your{" "}
            <strong className="text-foreground">{receipt.topic}</strong> note has been queued and a confirmation copy
            is set for <strong className="text-foreground">{receipt.email}</strong>.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Badge variant="glass">{receipt.topic}</Badge>
            {receipt.budget && <Badge variant="default">Budget: {receipt.budget}</Badge>}
            <Badge variant="teal">{contactPage.formCopy.etaBadge}</Badge>
          </div>
        </AlertDescription>
      </Alert>

      <Button variant="outline" onClick={onReset}>
        <RotateCcw /> Send another message
      </Button>
    </div>
  );
}
