import { Form, useSearchParams, useSubmit } from "@remix-run/react";
import { useRef } from "react";

import { Input, Select } from "~/components/ui/input";
import { SearchIcon } from "~/components/ui/icons";
import { DAYS, PERIODS } from "~/data/psychologists";

export function FilterBar() {
  const [searchParams] = useSearchParams();
  const submit = useSubmit();
  const formRef = useRef<HTMLFormElement>(null);

  const day = searchParams.get("day") ?? "all";
  const period = searchParams.get("period") ?? "all";
  const sort = searchParams.get("sort") ?? "rating";
  const query = searchParams.get("q") ?? "";

  function autoSubmit() {
    if (formRef.current) submit(formRef.current, { replace: true });
  }

  return (
    <Form
      ref={formRef}
      method="get"
      role="search"
      aria-label="Filter psikolog"
      className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto]"
    >
      <div className="relative">
        <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <label htmlFor="filter-q" className="sr-only">
          Cari nama atau keahlian psikolog
        </label>
        <Input
          id="filter-q"
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Cari nama atau keahlian psikolog"
          className="pl-10"
          onChange={(e) => {
            // debounce-lite: submit when cleared or after a brief pause via blur/enter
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
    </Form>
  );
}
