import { Link } from "@remix-run/react";

import { RatingDisplay } from "~/components/psychologist/rating-display";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Card } from "~/components/ui/card";
import { CalendarIcon } from "~/components/ui/icons";
import { DAYS, type DayId } from "~/data/psychologists";
import type { PsychologistListItem } from "~/services/psychologists.server";
import { cn } from "~/lib/utils";

function dayLabel(day: DayId): string {
  return DAYS.find((d) => d.id === day)?.label ?? day;
}

export function PsychologistCard({
  p,
  variant = "list",
}: {
  p: PsychologistListItem;
  variant?: "list" | "carousel";
}) {
  const isCarousel = variant === "carousel";

  return (
    <Card
      className={cn(
        "relative flex gap-4 p-5 transition-shadow hover:shadow-[var(--shadow-soft)]",
        isCarousel ? "h-full flex-col" : "flex-col sm:flex-row sm:items-center",
      )}
    >
      <img
        src={p.avatar}
        alt={`Foto ${p.name}`}
        width={88}
        height={88}
        loading="lazy"
        className={cn(
          "shrink-0 rounded-full border-2 border-border bg-muted object-cover",
          isCarousel ? "mx-auto h-24 w-24" : "h-20 w-20 sm:h-[88px] sm:w-[88px]",
        )}
      />

      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col gap-3",
          isCarousel && "text-center",
        )}
      >
        <div>
          <Badge variant="accent">{p.category}</Badge>
          <h3 className="mt-2 text-lg font-bold leading-tight">
            <Link
              to={`/psikolog/${p.slug}`}
              className="rounded outline-none after:absolute after:inset-0 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
            >
              {p.name}
            </Link>
          </h3>
        </div>

        <RatingDisplay
          sessions={p.sessions}
          helpedPercent={p.helpedPercent}
          reviewsCount={p.reviewsCount}
          experience={p.experience}
          className={isCarousel ? "justify-center" : undefined}
        />

        <div
          className={cn(
            "flex items-center gap-1.5 text-sm",
            isCarousel && "justify-center",
          )}
        >
          <CalendarIcon className="h-4 w-4 text-accent" />
          {p.nearest ? (
            <span className="text-muted-foreground">
              Jadwal terdekat:{" "}
              <span className="font-medium text-foreground">
                {dayLabel(p.nearest.day)} {p.nearest.time} WIB
              </span>
            </span>
          ) : (
            <span className="text-muted-foreground">
              Jadwal menyusul, ajukan permintaan
            </span>
          )}
        </div>
      </div>

      <div
        className={cn(
          "relative z-10 shrink-0",
          isCarousel ? "mt-auto w-full" : "mt-1 sm:ml-auto",
        )}
      >
        <Button
          asChild
          variant="accent"
          size="sm"
          className={cn(!isCarousel && "w-full sm:w-auto")}
        >
          <Link to={`/psikolog/${p.slug}`}>Booking Sesi</Link>
        </Button>
      </div>
    </Card>
  );
}
