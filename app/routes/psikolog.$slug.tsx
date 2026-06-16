import { json } from "@remix-run/node";
import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";

import { Container } from "~/components/layout/container";
import { SiteShell } from "~/components/layout/site-shell";
import { RatingDisplay } from "~/components/psychologist/rating-display";
import { ScheduleBooker } from "~/components/psychologist/schedule-booker";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Card } from "~/components/ui/card";
import {
  ChevronRightIcon,
  MapPinIcon,
  PlayIcon,
  ShieldIcon,
} from "~/components/ui/icons";
import { formatIDR } from "~/lib/utils";
import { getPsychologistBySlug } from "~/services/psychologists.server";

export const meta: MetaFunction<typeof loader> = ({ data }) => {
  if (!data?.psychologist) return [{ title: "Psikolog tidak ditemukan — Ibunda.id" }];
  return [
    { title: `${data.psychologist.name} — Ibunda.id` },
    {
      name: "description",
      content: data.psychologist.about.slice(0, 150),
    },
  ];
};

export async function loader({ params }: LoaderFunctionArgs) {
  const psychologist = await getPsychologistBySlug(params.slug ?? "");
  if (!psychologist) {
    throw json({ message: "Psikolog tidak ditemukan." }, { status: 404 });
  }
  return json({ psychologist });
}

export default function PsychologistDetail() {
  const { psychologist: p } = useLoaderData<typeof loader>();

  return (
    <SiteShell>
      <Container className="py-6">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link to="/" className="hover:text-foreground">
                Beranda
              </Link>
            </li>
            <ChevronRightIcon className="h-3.5 w-3.5" />
            <li>
              <Link to="/psikolog" className="hover:text-foreground">
                List Psikolog
              </Link>
            </li>
            <ChevronRightIcon className="h-3.5 w-3.5" />
            <li aria-current="page" className="font-medium text-foreground">
              {p.name}
            </li>
          </ol>
        </nav>
      </Container>

      <Container className="grid gap-8 pb-28 lg:grid-cols-[320px_1fr] lg:pb-16">
        {/* Profile sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="p-6 text-center">
            <img
              src={p.avatar}
              alt={`Foto ${p.name}`}
              width={144}
              height={144}
              className="mx-auto h-36 w-36 rounded-full border-4 border-border bg-muted object-cover"
            />
            <div className="mt-4">
              <Badge variant="accent">{p.category}</Badge>
            </div>
            <h1 className="mt-3 text-xl font-bold leading-tight">{p.name}</h1>
            <div className="mt-4 flex justify-center">
              <RatingDisplay
                sessions={p.sessions}
                helpedPercent={p.helpedPercent}
                reviewsCount={p.reviewsCount}
                experience={p.experience}
              />
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
              <MapPinIcon className="h-4 w-4" />
              {p.locations.join(" · ")}
            </div>

            <div className="mt-5 rounded-2xl bg-muted/60 p-4">
              <p className="text-sm text-muted-foreground">Mulai dari</p>
              <p className="text-2xl font-extrabold text-primary">
                {formatIDR(p.pricePerSession)}
              </p>
              <p className="text-xs text-muted-foreground">per sesi</p>
            </div>

            <Button asChild variant="accent" size="lg" className="mt-5 w-full">
              <a href="#jadwal">Cari Jadwal</a>
            </Button>
          </Card>
        </aside>

        {/* Main content */}
        <div className="space-y-10">
          <section>
            <h2 className="text-2xl font-bold">Detail Psikolog</h2>

            <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-muted/40">
              <div className="relative flex aspect-video items-center justify-center bg-brand-dark/90">
                <img
                  src={p.avatar}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover opacity-30"
                />
                <button
                  type="button"
                  className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label="Putar video perkenalan psikolog"
                >
                  <PlayIcon className="h-7 w-7" />
                </button>
                <p className="absolute bottom-4 left-4 text-sm font-medium text-white">
                  Video perkenalan {p.name.split(",")[0]}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <span className="inline-flex items-center gap-2 rounded-xl bg-muted px-3 py-2">
                <ShieldIcon className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">SIPP:</span>
                <span className="font-medium">{p.sipp}</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl bg-muted px-3 py-2">
                <ShieldIcon className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">STR:</span>
                <span className="font-medium">{p.str}</span>
              </span>
            </div>
            <p className="mt-5 leading-relaxed text-foreground/90">{p.about}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold">Pendidikan</h2>
            <ul className="mt-4 space-y-3">
              {p.education.map((edu) => (
                <li
                  key={edu.degree + edu.year}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                >
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary-soft text-sm font-bold text-primary">
                    {edu.year.slice(2)}
                  </span>
                  <div>
                    <p className="font-semibold">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground">
                      {edu.year} · {edu.degree}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold">Topik Keahlian</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.topics.map((topic) => (
                <li key={topic}>
                  <Badge variant="primary">{topic}</Badge>
                </li>
              ))}
            </ul>
          </section>

          <section id="jadwal" className="scroll-mt-24">
            <h2 className="text-xl font-bold">Jadwal dan Layanan Tersedia</h2>
            <Card className="mt-4 p-6">
              <ScheduleBooker psychologist={p} />
            </Card>
          </section>

          <section>
            <h2 className="text-xl font-bold">
              Ulasan ({p.reviewsCount})
            </h2>
            <ul className="mt-4 space-y-4">
              {p.reviews.map((review) => (
                <li key={review.initials + review.date}>
                  <Card className="p-5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-primary-soft text-sm font-bold text-primary">
                        {review.initials}
                      </span>
                      <div>
                        <Badge variant="primary">
                          {review.service}
                          {review.helped ? " · Terbantu" : ""}
                        </Badge>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {new Date(review.date).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                      {review.text}
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-4 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Mulai dari</p>
            <p className="text-lg font-bold text-primary">
              {formatIDR(p.pricePerSession)}
            </p>
          </div>
          <Button asChild variant="accent" size="lg">
            <a href="#jadwal">Cari Jadwal</a>
          </Button>
        </div>
      </div>
    </SiteShell>
  );
}
