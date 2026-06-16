import { Form, Link, useSearchParams, useSubmit } from "@remix-run/react";
import { useRef } from "react";

import { Button } from "~/components/ui/button";
import { Input, Select } from "~/components/ui/input";
import { SearchIcon } from "~/components/ui/icons";
import { DAYS, PERIODS } from "~/data/psychologists";
import { cn } from "~/lib/utils";

function buildUrl(searchParams: URLSearchParams, patch: Record<string, string | null>) {
  const next = new URLSearchParams(searchParams);
  for (const [key, value] of Object.entries(patch)) {
    if (value === null || value === "all") next.delete(key);
    else next.set(key, value);
  }
  const qs = next.toString();
  return qs ? `/psikolog?${qs}` : "/psikolog";
}

export function FilterBar() {
  const [searchParams] = useSearchParams();
  const submit = useSubmit();
  const formRef = useRef<HTMLFormElement>(null);

  const day = searchParams.get("day") ?? "all";
  const period = searchParams.get("period") ?? "all";
  const sort = searchParams.get("sort") ?? "rating";
  const query = searchParams.get("q") ?? "";
  const view = searchParams.get("view") ?? "schedule";

  function autoSubmit() {
    if (formRef.current) submit(formRef.current, { replace: true });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Link
          to={buildUrl(searchParams, { view: "schedule" })}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
            view !== "all"
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-card text-muted-foreground hover:bg-muted",
          )}
          preventScrollReset
        >
          Jadwal Psikolog
        </Link>
        <Link
          to={buildUrl(searchParams, { view: "all", day: null, period: null })}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
            view === "all"
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-card text-muted-foreground hover:bg-muted",
          )}
          preventScrollReset
        >
          Semua Psikolog
        </Link>
      </div>

      {view !== "all" ? (
        <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <Link
            to={buildUrl(searchParams, { day: null })}
            className={cn(
              "shrink-0 rounded-xl border px-4 py-2 text-sm font-medium transition-colors",
              day === "all"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-muted",
            )}
            preventScrollReset
          >
            Semua Jadwal
          </Link>
          {DAYS.map((d) => (
            <Link
              key={d.id}
              to={buildUrl(searchParams, { day: d.id })}
              className={cn(
                "shrink-0 rounded-xl border px-4 py-2 text-sm font-medium transition-colors",
                day === d.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:bg-muted",
              )}
              preventScrollReset
            >
              {d.label}
            </Link>
          ))}
        </div>
      ) : null}

      <Form
        ref={formRef}
        method="get"
        role="search"
        aria-label="Filter psikolog"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto_auto]"
      >
        <input type="hidden" name="view" value={view} />

        <div className="relative sm:col-span-2 lg:col-span-1">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <label htmlFor="filter-q" className="sr-only">
            Cari nama atau keahlian psikolog
          </label>
          <Input
            id="filter-q"
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Masukkan nama psikolog"
            className="pl-10"
            onChange={(e) => {
              if (e.target.value === "") autoSubmit();
            }}
          />
        </div>

        <div>
          <label htmlFor="filter-day" className="sr-only">
            Hari
          </label>
          <Select
            id="filter-day"
            name="day"
            defaultValue={day}
            onChange={autoSubmit}
          >
            <option value="all">Semua Hari</option>
            {DAYS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <label htmlFor="filter-period" className="sr-only">
            Waktu
          </label>
          <Select
            id="filter-period"
            name="period"
            defaultValue={period}
            onChange={autoSubmit}
          >
            <option value="all">Semua Waktu</option>
            {PERIODS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label} ({p.range})
              </option>
            ))}
          </Select>
        </div>

        <div>
          <label htmlFor="filter-sort" className="sr-only">
            Urutkan
          </label>
          <Select
            id="filter-sort"
            name="sort"
            defaultValue={sort}
            onChange={autoSubmit}
          >
            <option value="rating">Paling Direkomendasikan</option>
            <option value="price-asc">Harga Termurah</option>
            <option value="price-desc">Harga Tertinggi</option>
          </Select>
        </div>

        <Button type="submit" variant="primary" className="w-full sm:w-auto">
          <SearchIcon className="h-4 w-4" />
          Cari
        </Button>
      </Form>
    </div>
  );
}
