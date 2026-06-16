import type { HTMLAttributes } from "react";

import { cn } from "~/lib/utils";

type BadgeVariant = "accent" | "primary" | "muted" | "outline";

const variants: Record<BadgeVariant, string> = {
  accent: "bg-accent-soft text-accent-foreground",
  primary: "bg-primary-soft text-primary",
  muted: "bg-muted text-muted-foreground",
  outline: "border border-border text-muted-foreground",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ className, variant = "muted", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
