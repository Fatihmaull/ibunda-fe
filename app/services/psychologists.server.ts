import {
  PSYCHOLOGISTS,
  type DayId,
  type Period,
  type Psychologist,
} from "~/data/psychologists";

export interface PsychologistFilters {
  day?: DayId | "all";
  period?: Period | "all";
  query?: string;
  sort?: "rating" | "price-asc" | "price-desc";
}

export interface NearestSlot {
  day: DayId;
  time: string;
}

export interface PsychologistListItem extends Psychologist {
  nearest: NearestSlot | null;
}

function getNearest(p: Psychologist): NearestSlot | null {
  for (const entry of p.availability) {
    if (entry.slots.length > 0) {
      return { day: entry.day, time: entry.slots[0].time };
    }
  }
  return null;
}

function matchesDay(p: Psychologist, day: DayId): boolean {
  return p.availability.some((a) => a.day === day && a.slots.length > 0);
}

function matchesPeriod(p: Psychologist, period: Period): boolean {
  return p.availability.some((a) =>
    a.slots.some((slot) => slot.period === period),
  );
}

/**
 * Simulates an async API call. In production this would be a `fetch` to the
 * Ibunda API; the loader contract stays identical.
 */
export async function getPsychologists(
  filters: PsychologistFilters = {},
): Promise<PsychologistListItem[]> {
  const { day = "all", period = "all", query = "", sort = "rating" } = filters;
  const normalizedQuery = query.trim().toLowerCase();

  let result = PSYCHOLOGISTS.filter((p) => {
    if (day !== "all" && !matchesDay(p, day)) return false;
    if (period !== "all" && !matchesPeriod(p, period)) return false;
    if (normalizedQuery) {
      const haystack = (
        p.name +
        " " +
        p.category +
        " " +
        p.topics.join(" ")
      ).toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  });

  result = [...result].sort((a, b) => {
    if (sort === "price-asc") return a.pricePerSession - b.pricePerSession;
    if (sort === "price-desc") return b.pricePerSession - a.pricePerSession;
    return b.helpedPercent - a.helpedPercent || b.sessions - a.sessions;
  });

  return result.map((p) => ({ ...p, nearest: getNearest(p) }));
}

export async function getPsychologistBySlug(
  slug: string,
): Promise<Psychologist | null> {
  return PSYCHOLOGISTS.find((p) => p.slug === slug) ?? null;
}
