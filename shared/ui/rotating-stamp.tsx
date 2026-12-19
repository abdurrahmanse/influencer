import { Sparkles } from "lucide-react";
import { useId } from "react";
import { cn } from "@/shared/lib/cn";

type RotatingStampProps = {
  text?: string;
  size?: number;
  className?: string;
};

/** Circular rotating editorial seal stamp with centered icon. */
export function RotatingStamp({
  text = "5.1M COMMUNITY · 63 COUNTRIES · ",
  size = 112,
  className,
}: RotatingStampProps) {
  const id = useId();
  return (
    <div
      className={cn(
        "glass-strong relative grid place-items-center rounded-full shadow-2xl select-none",
        className,
      )}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg viewBox="0 0 120 120" className="size-full animate-spin-slow">
        <defs>
          <path id={id} d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
        </defs>
        <text className="fill-foreground text-[9.4px] font-semibold tracking-[0.23em] uppercase">
          <textPath href={`#${id}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute grid size-9 place-items-center rounded-full bg-gradient-to-br from-primary to-brand-3 text-primary-foreground shadow-lg">
        <Sparkles className="size-4" />
      </span>
    </div>
  );
}
