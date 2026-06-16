import { useNavigate } from "@remix-run/react";
import { useMemo, useState } from "react";

import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { CalendarIcon, CheckIcon, ClockIcon } from "~/components/ui/icons";
import { useBooking, type SessionType } from "~/context/booking-context";
import {
  DAYS,
  PERIODS,
  type DayId,
  type Psychologist,
} from "~/data/psychologists";
import { cn, formatIDR } from "~/lib/utils";

export function ScheduleBooker({ psychologist }: { psychologist: Psychologist }) {
  const navigate = useNavigate();
  const { setSelection } = useBooking();

  const availableDays = useMemo(
    () => psychologist.availability.filter((a) => a.slots.length > 0),
    [psychologist.availability],
  );

  const [sessionType, setSessionType] = useState<SessionType>(
    psychologist.sessionTypes[0],
  );
  const [selectedDay, setSelectedDay] = useState<DayId | null>(
    availableDays[0]?.day ?? null,
  );
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const price =
    sessionType === "offline"
      ? psychologist.priceOffline
      : psychologist.pricePerSession;

  const dayEntry = availableDays.find((a) => a.day === selectedDay);

  function handleConfirm() {
    if (!selectedDay || !selectedTime) return;
    const dayLabel = DAYS.find((d) => d.id === selectedDay)?.label ?? selectedDay;
    setSelection({
      psychologistId: psychologist.id,
      psychologistName: psychologist.name,
      psychologistTitle: psychologist.category,
      psychologistAvatar: psychologist.avatar,
      pricePerSession: price,
      sessionType,
      day: dayLabel,
      time: selectedTime,
    });
    navigate("/checkout");
  }

  return (
    <div className="space-y-6">
      {/* Session type */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground">
          Jenis Sesi
        </h3>
        <div
          role="radiogroup"
          aria-label="Jenis sesi"
          className="mt-2 inline-flex rounded-full border border-border bg-muted p-1"
        >
          {psychologist.sessionTypes.map((type) => (
            <button
              key={type}
              type="button"
              role="radio"
              aria-checked={sessionType === type}
              onClick={() => setSessionType(type)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                sessionType === type
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {type === "online" ? "Online" : "Tatap Muka"}
            </button>
          ))}
        </div>
      </div>

      {/* Day selector */}
      <div>
        <h3 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
          <CalendarIcon className="h-4 w-4" /> Pilih Hari
        </h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {availableDays.map((a) => {
            const label = DAYS.find((d) => d.id === a.day)?.label ?? a.day;
            const active = selectedDay === a.day;
            return (
              <button
                key={a.day}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedDay(a.day);
                  setSelectedTime(null);
                }}
                className={cn(
                  "rounded-xl border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card hover:bg-muted",
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Time slots grouped by period */}
      <div>
        <h3 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
          <ClockIcon className="h-4 w-4" /> Pilih Waktu
        </h3>
        <div className="mt-3 space-y-4">
          {PERIODS.map((period) => {
            const slots =
              dayEntry?.slots.filter((s) => s.period === period.id) ?? [];
            if (slots.length === 0) return null;
            return (
              <div key={period.id}>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {period.label} · {period.range}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {slots.map((slot) => {
                    const active = selectedTime === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedTime(slot.time)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          active
                            ? "border-accent bg-accent-soft text-accent-foreground"
                            : "border-border bg-card hover:bg-muted",
                        )}
                      >
                        {active ? <CheckIcon className="h-4 w-4" /> : null}
                        {slot.time} WIB
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary + confirm */}
      <div className="flex flex-col gap-4 rounded-2xl bg-muted/60 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Biaya per sesi</p>
          <p className="text-xl font-bold text-primary">{formatIDR(price)}</p>
          {selectedDay && selectedTime ? (
            <p className="mt-1 text-sm text-muted-foreground">
              {DAYS.find((d) => d.id === selectedDay)?.label}, {selectedTime} WIB
              · {sessionType === "online" ? "Online" : "Tatap Muka"}
            </p>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">
              Pilih hari dan waktu untuk melanjutkan
            </p>
          )}
        </div>
        <Button
          variant="accent"
          size="lg"
          onClick={handleConfirm}
          disabled={!selectedTime}
        >
          Booking Sesi
        </Button>
      </div>
    </div>
  );
}

export function SessionTypeBadges({ types }: { types: SessionType[] }) {
  return (
    <div className="flex gap-2">
      {types.map((t) => (
        <Badge key={t} variant="muted">
          {t === "online" ? "Online" : "Tatap Muka"}
        </Badge>
      ))}
    </div>
  );
}
