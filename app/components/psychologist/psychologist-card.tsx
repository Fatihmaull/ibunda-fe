import { Link } from "@remix-run/react";

import { RatingDisplay } from "~/components/psychologist/rating-display";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Card } from "~/components/ui/card";
import { CalendarIcon } from "~/components/ui/icons";
import { DAYS, type DayId } from "~/data/psychologists";
import type { PsychologistListItem } from "~/services/psychologists.server";

function dayLabel(day: DayId): string {
  return DAYS.find((d) => d.id === day)?.label ?? day;
}

export function PsychologistCard({ p }: { p: PsychologistListItem }) {
  return (
    <Card className="relative flex flex-col gap-4 p-5 transition-shadow hover:shadow-[var(--shadow-soft)] sm:flex-row sm:items-start">
      <img
        src={p.avatar}
        alt={`Foto ${p.name}`}
        width={88}
        height={88}
        loading="lazy"
        className="h-20 w-20 shrink-0 rounded-2xl border border-border bg-muted object-cover sm:h-22 sm:w-22"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-3">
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
        />

        <div className="flex items-center gap-1.5 text-sm">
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

      <div className="relative z-10 mt-1 flex shrink-0 sm:flex-col sm:items-end sm:justify-between">
        <Button asChild variant="accent" size="sm" className="w-full sm:w-auto">
          <Link to={`/psikolog/${p.slug}`}>Booking Sesi</Link>
        </Button>
      </div>
    </Card>
  );
}
