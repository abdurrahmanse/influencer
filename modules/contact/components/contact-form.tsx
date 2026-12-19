"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { budgets, contactPage, topics } from "@/data/contact";
import { ChoicePills } from "@/shared/components/choice-pills";
import { hashString } from "@/shared/lib/art";
import { fireConfetti } from "@/shared/lib/confetti";
import { Button } from "@/shared/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/shared/ui/form";
import { Input } from "@/shared/ui/input";
import { Skeleton } from "@/shared/ui/skeleton";
import { Textarea } from "@/shared/ui/textarea";
import { contactSchema, type ContactValues } from "../schema";
import { InquiryReceipt, type InquiryReceiptData } from "./inquiry-receipt";

export function ContactForm({
  defaultTopic = "Brand partnership",
}: {
  defaultTopic?: ContactValues["topic"];
}) {
  const [receipt, setReceipt] = useState<InquiryReceiptData | null>(null);
  const { formCopy } = contactPage;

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

    fireConfetti("celebrate");
    toast.success("Message sent!", {
      description: `Thanks ${values.name.split(" ")[0]}, ref ${refId} — I'll reply within 48 hours.`,
    });
    form.reset({ name: "", email: "", topic: defaultTopic, budget: undefined, message: "" });
  };

  if (receipt) {
    return <InquiryReceipt receipt={receipt} onReset={() => setReceipt(null)} />;
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
        {isSubmitting && (
          <div className="space-y-3 rounded-2xl border p-4" aria-live="polite">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-primary uppercase">
              <Loader2 className="size-3.5 animate-spin" /> {formCopy.dispatchingLabel}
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
                <FormLabel>{formCopy.nameLabel}</FormLabel>
                <FormControl>
                  <Input placeholder={formCopy.namePlaceholder} autoComplete="name" {...field} />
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
                <FormLabel>{formCopy.emailLabel}</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder={formCopy.emailPlaceholder}
                    autoComplete="email"
                    {...field}
                  />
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
              <FormLabel>{formCopy.topicLabel}</FormLabel>
              <ChoicePills
                ariaLabel="Topic"
                options={topics}
                value={field.value}
                onChange={(v) => v && field.onChange(v)}
              />
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="budget"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{formCopy.budgetLabel}</FormLabel>
              <ChoicePills
                ariaLabel="Estimated budget"
                options={budgets}
                value={field.value}
                onChange={field.onChange}
                allowDeselect
                size="sm"
                tone="brand2"
              />
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{formCopy.messageLabel}</FormLabel>
              <FormControl>
                <Textarea placeholder={formCopy.messagePlaceholder} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? <Loader2 className="animate-spin" /> : <Send />}
          {isSubmitting ? formCopy.submittingLabel : formCopy.submitLabel}
        </Button>
      </form>
    </Form>
  );
}
