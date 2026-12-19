import { cn } from "@/shared/lib/cn";

export function Eyebrow({ children, className }: { children: string; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-semibold tracking-[0.28em] text-primary uppercase",
        className,
      )}
    >
      <span className="h-px w-10 bg-primary" />
      {children}
    </p>
  );
}
