import type { ReactNode } from "react";
import { Eyebrow } from "@/shared/components/eyebrow";
import { cn } from "@/shared/lib/cn";
import { Reveal } from "./reveal";
import { SplitHeading } from "./split-heading";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-14 flex flex-col gap-6 sm:mb-20",
        align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <Reveal variant="blur">
          <Eyebrow className={cn("mb-4", align === "center" && "justify-center")}>{eyebrow}</Eyebrow>
        </Reveal>
        <SplitHeading
          text={title}
          className="font-display text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl"
        />
        {description && (
          <Reveal delay={0.15}>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">{description}</p>
          </Reveal>
        )}
      </div>
      {action && <Reveal variant="left">{action}</Reveal>}
    </div>
  );
}
