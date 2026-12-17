"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { cn } from "@/shared/lib/cn";
import { newsletterSchema, type NewsletterValues } from "../schema";

export function NewsletterForm({ className }: { className?: string }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<NewsletterValues>({ resolver: zodResolver(newsletterSchema) });

  const onSubmit = async (values: NewsletterValues) => {
    // Frontend-only: simulate the network round-trip.
    await new Promise((r) => setTimeout(r, 900));
    toast.success("You're on the list!", { description: `Postcards will land at ${values.email}` });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={cn("w-full", className)}>
      <div className="glass-strong flex items-center gap-2 rounded-full p-1.5 pl-6 focus-within:border-primary">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="you@email.com"
          aria-invalid={!!errors.email}
          className="h-11 min-w-0 flex-1 bg-transparent outline-none placeholder:text-subtle"
          {...register("email")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="grid h-11 shrink-0 place-items-center rounded-full bg-gradient-to-r from-primary to-brand-2 px-5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105 disabled:opacity-70"
        >
          {isSubmitting ? (
            <Loader2 className="size-4 animate-spin" />
          ) : isSubmitSuccessful ? (
            <Check className="size-4" />
          ) : (
            <span className="flex items-center gap-2">
              Join <ArrowRight className="size-4" />
            </span>
          )}
        </button>
      </div>
      {errors.email && (
        <p role="alert" className="mt-2 pl-6 text-sm text-primary">
          {errors.email.message}
        </p>
      )}
    </form>
  );
}
