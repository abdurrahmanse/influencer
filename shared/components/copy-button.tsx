"use client";

import { Check, Copy } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { toast } from "sonner";
import { Button } from "@/shared/ui/button";

type CopyButtonProps = Omit<ComponentProps<typeof Button>, "onClick"> & {
  text: string | (() => string);
  label?: string;
  copiedLabel?: string;
  toastTitle?: string;
  toastDescription?: string;
};

/** Reusable copy-to-clipboard button with checkmark feedback and toast notification. */
export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  toastTitle = "Copied to clipboard!",
  toastDescription,
  children,
  ...props
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      const resolved = typeof text === "function" ? text() : text;
      await navigator.clipboard.writeText(resolved);
      setCopied(true);
      toast.success(toastTitle, toastDescription ? { description: toastDescription } : undefined);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy to clipboard.");
    }
  };

  return (
    <Button type="button" onClick={handleCopy} {...props}>
      {copied ? <Check /> : <Copy />}
      {children ?? (copied ? copiedLabel : label)}
    </Button>
  );
}
