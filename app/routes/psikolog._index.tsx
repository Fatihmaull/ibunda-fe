import { json } from "@remix-run/node";
import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { Link, useLoaderData, useNavigation, useSearchParams } from "@remix-run/react";

import { Container } from "~/components/layout/container";
import { SiteShell } from "~/components/layout/site-shell";
import { PsychologistCard } from "~/components/psychologist/psychologist-card";
import { PsychologistCardSkeleton } from "~/components/psychologist/card-skeleton";
import { FilterBar } from "~/components/psychologist/filter-bar";
import { Button } from "~/components/ui/button";
import { CloseIcon, SearchIcon } from "~/components/ui/icons";
import { DAYS, PERIODS, type DayId, type Period } from "~/data/psychologists";
import {
  getPsychologists,
  type PsychologistFilters,
} from "~/services/psychologists.server";

export const meta: MetaFunction = () => [
  { title: "List Psikolog — Ibunda.id" },
  {
    name: "description",
    content:
      "Buat janji konseling individual, pasangan, maupun keluarga secara online atau tatap muka bersama psikolog berlisensi Ibunda.id.",
  },
];

export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const filters: PsychologistFilters = {
    day: (url.searchParams.get("day") as DayId | "all") ?? "all",
    period: (url.searchParams.get("period") as Period | "all") ?? "all",
    query: url.searchParams.get("q") ?? "",
    sort:
      (url.searchParams.get("sort") as PsychologistFilters["sort"]) ?? "rating",
  };
  const psychologists = await getPsychologists(filters);
  return json({ psychologists, filters });
}

const SORT_LABELS: Record<string, string> = {
  rating: "Paling Direkomendasikan",
  "price-asc": "Harga Termurah",
  "price-desc": "Harga Tertinggi",
};

export default function PsychologistList() {
  const { psychologists } = useLoaderData<typeof loader>();
  const navigation = useNavigation();
  const [searchParams] = useSearchParams();

  const isFiltering =
    navigation.state === "loading" &&
    navigation.location?.pathname === "/psikolog";

  const activeChips = buildActiveChips(searchParams);

  return (
    <SiteShell>
      <section className="border-b border-border bg-muted/40">
        <Container className="py-10 sm:py-14">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Layanan Konseling Ibunda.id
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Buat janji konseling individual, berpasangan, maupun bersama
            keluarga secara online ataupun tatap muka di Jakarta, Bandung, Bali,
            dan kota lainnya.
          </p>
        </Container>
      </section>

      <Container className="py-8">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)] sm:p-5">
          <FilterBar />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            Menampilkan{" "}
            <span className="font-semibold text-foreground">
              {psychologists.length}
            </span>{" "}
            psikolog
          </p>

          {activeChips.length > 0 ? (
            <ul className="flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <li key={chip.key}>
                  <Link
                    to={chip.removeTo}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary-soft/70"
                    aria-label={`Hapus filter ${chip.label}`}
                    preventScrollReset
                  >
                    {chip.label}
                    <CloseIcon className="h-3.5 w-3.5" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/psikolog"
                  className="text-xs font-semibold text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                  preventScrollReset
                >
                  Hapus semua
                </Link>
              </li>
            </ul>
          ) : null}
        </div>

        <div className="mt-6">
          {isFiltering ? (
            <ul className="grid gap-5 lg:grid-cols-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <li key={i}>
                  <PsychologistCardSkeleton />
                </li>
              ))}
            </ul>
          ) : psychologists.length > 0 ? (
            <ul className="grid gap-5 lg:grid-cols-2">
              {psychologists.map((p) => (
                <li key={p.id}>
                  <PsychologistCard p={p} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState />
          )}
        </div>
      </Container>
    </SiteShell>
  );
}

function EmptyState() {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-muted text-muted-foreground">
        <SearchIcon className="h-7 w-7" />
      </span>
      <h2 className="mt-4 text-lg font-bold">Belum ada psikolog yang cocok</h2>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        Coba ubah atau hapus filter pencarianmu untuk melihat lebih banyak
        psikolog yang tersedia.
      </p>
      <Button asChild variant="outline" className="mt-6">
        <Link to="/psikolog">Hapus semua filter</Link>
      </Button>
    </div>
  );
}

interface Chip {
  key: string;
  label: string;
  removeTo: string;
}

function buildActiveChips(searchParams: URLSearchParams): Chip[] {
  const chips: Chip[] = [];
  const makeRemove = (key: string) => {
    const next = new URLSearchParams(searchParams);
    next.delete(key);
    const qs = next.toString();
    return qs ? `/psikolog?${qs}` : "/psikolog";
  };

  const day = searchParams.get("day");
  if (day && day !== "all") {
    const label = DAYS.find((d) => d.id === day)?.label ?? day;
    chips.push({ key: "day", label, removeTo: makeRemove("day") });
  }

  const period = searchParams.get("period");
  if (period && period !== "all") {
    const label = PERIODS.find((p) => p.id === period)?.label ?? period;
    chips.push({ key: "period", label, removeTo: makeRemove("period") });
  }

  const query = searchParams.get("q");
  if (query) {
    chips.push({
      key: "q",
      label: `"${query}"`,
      removeTo: makeRemove("q"),
    });
  }

  const sort = searchParams.get("sort");
  if (sort && sort !== "rating") {
    chips.push({
      key: "sort",
      label: SORT_LABELS[sort] ?? sort,
      removeTo: makeRemove("sort"),
    });
  }

  return chips;
}
