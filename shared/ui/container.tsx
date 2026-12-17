import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

export function Container({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12", className)}
      {...props}
    />
  );
}

export function Section({
  className,
  ...props
}: ComponentProps<"section">) {
  return <section className={cn("relative py-24 sm:py-32", className)} {...props} />;
}
