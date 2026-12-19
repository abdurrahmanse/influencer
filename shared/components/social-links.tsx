import { socials } from "@/data/site";
import { cn } from "@/shared/lib/cn";
import { formatCompact } from "@/shared/lib/format";
import { Card } from "@/shared/ui/card";
import { socialIcons } from "@/shared/ui/social-icons";

export type SocialLinksVariant = "pills" | "bar" | "list" | "grid" | "compact" | "rows";

type SocialLinksProps = {
  variant?: SocialLinksVariant;
  showFollowers?: boolean;
  className?: string;
};

/** Versatile social channel directory shared across Hero, Stats, Footer, Contact, Links & Media Kit. */
export function SocialLinks({ variant = "pills", showFollowers = true, className }: SocialLinksProps) {
  if (variant === "bar") {
    return (
      <Card
        className={cn(
          "flex flex-col items-stretch divide-y sm:flex-row sm:divide-x sm:divide-y-0",
          className,
        )}
      >
        {socials.map((s) => {
          const Icon = socialIcons[s.id];
          return (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-1 items-center gap-4 p-6 transition-colors first:rounded-t-3xl last:rounded-b-3xl hover:bg-primary/10 sm:first:rounded-l-3xl sm:first:rounded-tr-none sm:last:rounded-r-3xl sm:last:rounded-bl-none"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary transition-transform group-hover:scale-110">
                <Icon className="size-6" />
              </span>
              <span>
                <span className="block font-display text-2xl leading-none font-semibold">
                  {formatCompact(s.followers)}
                </span>
                <span className="text-sm text-muted-foreground">{s.label} followers</span>
              </span>
            </a>
          );
        })}
      </Card>
    );
  }

  if (variant === "list") {
    return (
      <ul className={cn("space-y-3", className)}>
        {socials.map((s) => {
          const Icon = socialIcons[s.id];
          return (
            <li key={s.id}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="glass grid size-10 place-items-center rounded-full transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-4" />
                </span>
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    );
  }

  if (variant === "grid") {
    return (
      <ul className={cn("grid grid-cols-2 gap-3", className)}>
        {socials.map((s) => {
          const Icon = socialIcons[s.id];
          return (
            <li key={s.id}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="size-4" />
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    );
  }

  if (variant === "rows") {
    return (
      <ul className={cn("space-y-2 text-sm", className)}>
        {socials.map((s) => {
          const Icon = socialIcons[s.id];
          return (
            <li key={s.id} className="flex items-center justify-between rounded-xl border px-3 py-2">
              <span className="flex items-center gap-2 font-semibold">
                <Icon className="size-3.5 text-primary" />
                {s.label}
              </span>
              <span className="font-semibold text-primary">{formatCompact(s.followers)}</span>
            </li>
          );
        })}
      </ul>
    );
  }

  if (variant === "compact") {
    return (
      <div className={cn("flex flex-wrap justify-center gap-2", className)}>
        {socials.map((s) => {
          const Icon = socialIcons[s.id];
          return (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5"
            >
              <Icon className="size-3.5 text-primary" />
              {showFollowers ? formatCompact(s.followers) : s.label}
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <ul className={cn("flex flex-wrap gap-3", className)}>
      {socials.map((s) => {
        const Icon = socialIcons[s.id];
        return (
          <li key={s.id}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass group flex items-center gap-2.5 rounded-full py-2 pr-4 pl-2 text-sm transition-transform hover:-translate-y-1"
            >
              <span className="grid size-8 place-items-center rounded-full bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-4" />
              </span>
              {showFollowers && <span className="font-semibold">{formatCompact(s.followers)}</span>}
              <span className="hidden text-muted-foreground sm:inline">{s.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
