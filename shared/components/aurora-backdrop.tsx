import { cn } from "@/shared/lib/cn";

const opacityClasses = {
  subtle: "opacity-30",
  medium: "opacity-55",
  strong: "opacity-75",
} as const;

type AuroraBackdropProps = {
  opacity?: keyof typeof opacityClasses;
  fadeBottom?: boolean;
  className?: string;
};

export function AuroraBackdrop({ opacity = "medium", fadeBottom = false, className }: AuroraBackdropProps) {
  return (
    <>
      <div
        className={cn("bg-aurora pointer-events-none absolute inset-0", opacityClasses[opacity], className)}
      />
      {fadeBottom && (
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_58%,var(--background))]" />
      )}
    </>
  );
}
