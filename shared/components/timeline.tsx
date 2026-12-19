import { cn } from "@/shared/lib/cn";
import { Reveal } from "@/shared/ui/reveal";

export type TimelineItem = {
  eyebrow: string;
  title: string;
  description: string;
};

type TimelineProps = {
  items: readonly TimelineItem[];
  variant?: "compact" | "featured";
  className?: string;
};

/** Vertical accent timeline reused across About career milestones and Travel itineraries. */
export function Timeline({ items, variant = "compact", className }: TimelineProps) {
  return (
    <ol
      className={cn(
        "relative border-l-2 border-primary/30",
        variant === "featured" ? "space-y-12 pl-8 sm:pl-12" : "space-y-6 pl-8",
        className,
      )}
    >
      {items.map((item, i) => (
        <Reveal as="li" key={`${item.eyebrow}-${item.title}`} delay={i * 0.08} className="relative">
          <span
            className={cn(
              "absolute rounded-full bg-primary ring-4 ring-background",
              variant === "featured"
                ? "top-2 -left-[2.55rem] size-4 sm:-left-[3.55rem]"
                : "top-1.5 -left-[2.55rem] size-5",
            )}
          />
          {variant === "featured" ? (
            <>
              <p className="text-gradient font-display text-5xl font-semibold">{item.eyebrow}</p>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
            </>
          ) : (
            <>
              <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">{item.eyebrow}</p>
              <h3 className="mt-1 font-display text-2xl font-bold">{item.title}</h3>
            </>
          )}
          <p className="mt-2 leading-relaxed text-muted-foreground">{item.description}</p>
        </Reveal>
      ))}
    </ol>
  );
}
