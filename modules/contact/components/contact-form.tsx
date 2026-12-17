"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/shared/ui/form";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { contactSchema, topics, type ContactValues } from "../schema";

export function ContactForm({ defaultTopic = "Brand partnership" }: { defaultTopic?: ContactValues["topic"] }) {
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", topic: defaultTopic, message: "" },
  });
  const { isSubmitting } = form.formState;

  const onSubmit = async (values: ContactValues) => {
    // Frontend-only: simulate the network round-trip.
    await new Promise((r) => setTimeout(r, 1100));
    toast.success("Message sent!", { description: `Thanks ${values.name.split(" ")[0]}, I'll reply within 48 hours.` });
    form.reset({ name: "", email: "", topic: defaultTopic, message: "" });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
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
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea placeholder="Tell me about your idea, timeline and budget…" {...field} />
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
