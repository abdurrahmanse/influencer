"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import confetti from "canvas-confetti";
import { CheckCircle2, Loader2, RotateCcw, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { hashString } from "@/shared/lib/art";
import { cn } from "@/shared/lib/cn";
import { Alert, AlertDescription, AlertTitle } from "@/shared/ui/alert";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/shared/ui/form";
import { Input } from "@/shared/ui/input";
import { Skeleton } from "@/shared/ui/skeleton";
import { Textarea } from "@/shared/ui/textarea";
import { budgets, contactSchema, topics, type ContactValues } from "../schema";

type Receipt = {
  refId: string;
  name: string;
  email: string;
  topic: string;
  budget?: string;
};

export function ContactForm({ defaultTopic = "Brand partnership" }: { defaultTopic?: ContactValues["topic"] }) {
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", topic: defaultTopic, budget: undefined, message: "" },
  });
  const { isSubmitting } = form.formState;

  const onSubmit = async (values: ContactValues) => {
    // Frontend-only: simulate the network round-trip.
    await new Promise((r) => setTimeout(r, 1000));
    const refId = `AN-${hashString(`${values.email}:${values.name}:${values.topic}`).toString(36).slice(0, 5).toUpperCase()}`;

    setReceipt({
      refId,
      name: values.name,
      email: values.email,
      topic: values.topic,
      budget: values.budget,
    });

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      confetti({ particleCount: 55, spread: 70, origin: { y: 0.72 } });
    }

    toast.success("Message sent!", {
      description: `Thanks ${values.name.split(" ")[0]}, ref ${refId} — I'll reply within 48 hours.`,
    });
    form.reset({ name: "", email: "", topic: defaultTopic, budget: undefined, message: "" });
  };

  if (receipt) {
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
              <strong className="text-foreground">{receipt.topic}</strong> note has been queued and a confirmation copy is set for{" "}
              <strong className="text-foreground">{receipt.email}</strong>.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Badge variant="glass">{receipt.topic}</Badge>
              {receipt.budget && <Badge variant="default">Budget: {receipt.budget}</Badge>}
              <Badge variant="teal">ETA: &lt; 48h</Badge>
            </div>
          </AlertDescription>
        </Alert>

        <Button variant="outline" onClick={() => setReceipt(null)}>
          <RotateCcw /> Send another message
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
        {isSubmitting && (
          <div className="space-y-3 rounded-2xl border p-4" aria-live="polite">
            <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase">
              <Loader2 className="size-3.5 animate-spin" /> Dispatching your brief…
            </p>
            <Skeleton className="h-3 w-full rounded-full" />
            <Skeleton className="h-3 w-2/3 rounded-full" />
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your name</FormLabel>
                <FormControl>
                  <Input placeholder="Jane Doe" autoComplete="name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="jane@brand.com" autoComplete="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="topic"
          render={({ field }) => (
            <FormItem>
              <FormLabel>What&apos;s this about?</FormLabel>
              <div role="radiogroup" aria-label="Topic" className="flex flex-wrap gap-2">
                {topics.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    role="radio"
                    aria-checked={field.value === topic}
                    onClick={() => field.onChange(topic)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-semibold transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40",
                      field.value === topic
                        ? "border-transparent bg-primary text-primary-foreground shadow-lg"
                        : "glass text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {topic}
                  </button>
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="budget"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Estimated budget (optional)</FormLabel>
              <div role="radiogroup" aria-label="Estimated budget" className="flex flex-wrap gap-2">
                {budgets.map((b) => {
                  const selected = field.value === b;
                  return (
                    <button
                      key={b}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => field.onChange(selected ? undefined : b)}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40",
                        selected
                          ? "border-transparent bg-brand-2 text-primary-foreground"
                          : "glass text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {b}
                    </button>
                  );
                })}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea placeholder="Tell me about your idea, timeline and deliverables…" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? <Loader2 className="animate-spin" /> : <Send />}
          {isSubmitting ? "Sending…" : "Send message"}
        </Button>
      </form>
    </Form>
  );
}
