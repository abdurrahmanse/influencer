import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export const buttonVariants = cva(
  "group relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-tight whitespace-nowrap transition-all duration-300 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-accent via-accent-2 to-accent text-accent-fg bg-[length:200%_100%] bg-left shadow-[0_10px_30px_-10px_var(--accent)] hover:bg-right",
        glass: "glass-strong text-fg hover:bg-glass-strong",
        outline: "border border-line text-fg hover:border-accent hover:text-accent",
        ghost: "text-fg hover:bg-glass",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-12 px-6 text-sm",
        lg: "h-14 px-8 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonBase = VariantProps<typeof buttonVariants> & {
  children: ReactNode;
  className?: string;
};

type ButtonAsLink = ButtonBase & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;
type ButtonAsButton = ButtonBase & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant, size, className, children, ...rest } = props;
  const classes = cn(buttonVariants({ variant, size }), className);

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...linkProps } = rest as Omit<ButtonAsLink, keyof ButtonBase>;
    const external = /^https?:/.test(href);
    return (
      <Link
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...linkProps}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...(rest as ComponentProps<"button">)}>
      {children}
    </button>
  );
}
