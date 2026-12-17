import { site } from "@/data/site";
import { cn } from "@/shared/lib/cn";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";

const sizeClasses = {
  sm: "size-10",
  md: "size-12",
  lg: "size-24 ring-4 ring-primary/30 shadow-2xl",
} as const;

type CreatorAvatarProps = {
  size?: keyof typeof sizeClasses;
  className?: string;
};

/** Consistent creator avatar using the studio portrait photograph with monogram fallback. */
export function CreatorAvatar({ size = "sm", className }: CreatorAvatarProps) {
  return (
    <Avatar className={cn(sizeClasses[size], className)}>
      <AvatarImage src={site.portraitImage} alt={site.name} />
      <AvatarFallback>{site.initials}</AvatarFallback>
    </Avatar>
  );
}
