"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { newsletterContent } from "@/data/site";
import { cn } from "@/shared/lib/cn";
import { fireConfetti } from "@/shared/lib/confetti";
import { Button } from "@/shared/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/shared/ui/form";
import { Input } from "@/shared/ui/input";
import { newsletterSchema, type NewsletterValues } from "../schema";

export function NewsletterForm({ className }: { className?: string }) {
  const form = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });
  const { isSubmitting, isSubmitSuccessful } = form.formState;

  const onSubmit = async (values: NewsletterValues) => {
    // Frontend-only: simulate the network round-trip.
    await new Promise((r) => setTimeout(r, 850));
    fireConfetti("subtle");
    toast.success(newsletterContent.successTitle, {
      description: `${newsletterContent.successPrefix} ${values.email}`,
    });
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className={cn("w-full", className)}>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <div className="glass-strong flex items-center gap-2 rounded-full p-1.5 pl-2 focus-within:border-primary">
                <FormControl>
                  <Input
                    type="email"
                    autoComplete="email"
                    placeholder={newsletterContent.placeholder}
                    aria-label={newsletterContent.ariaLabel}
                    className="h-11 flex-1 border-0 bg-transparent shadow-none backdrop-blur-none focus-visible:ring-0"
                    {...field}
                  />
                </FormControl>
                <Button type="submit" disabled={isSubmitting} className="h-11 shrink-0 px-5">
                  {isSubmitting ? (
                    <Loader2 className="animate-spin" />
                  ) : isSubmitSuccessful ? (
                    <Check />
                  ) : (
                    <>
                      {newsletterContent.ctaLabel} <ArrowRight />
                    </>
                  )}
                </Button>
              </div>
              <FormMessage className="pl-6" />
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}
