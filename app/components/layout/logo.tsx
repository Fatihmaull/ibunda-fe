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
        "inline-flex items-center gap-2 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      aria-label="Ibunda.id beranda"
    >
      <span
        aria-hidden="true"
        className="font-[Pacifico,cursive] text-2xl leading-none text-primary sm:text-[1.75rem]"
      >
        Ibunda
      </span>
      <span className="sr-only">.id</span>
    </Link>
  );
}
