import { Link } from "@remix-run/react";

import { cn } from "~/lib/utils";

export function Logo({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      to="/"
      onClick={onNavigate}
      className={cn(
        "inline-flex items-center gap-2 rounded-lg text-xl font-extrabold tracking-tight",
        className,
      )}
      aria-label="Ibunda.id beranda"
    >
      <span
        aria-hidden="true"
        className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground"
      >
        ib
      </span>
      <span>
        Ibunda<span className="text-accent">.id</span>
      </span>
    </Link>
  );
}
