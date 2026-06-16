import { Link } from "@remix-run/react";

import { Container } from "~/components/layout/container";
import { Button } from "~/components/ui/button";
import {
  ArrowRightIcon,
  CheckIcon,
  ShieldIcon,
  VideoIcon,
} from "~/components/ui/icons";

const TRUST = [
  "Psikolog berlisensi",
  "Online & tatap muka",
  "Privasi terjaga",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-dark text-brand-dark-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
      />

      <Container className="relative grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:py-24">
        <div className="animate-[fade-up_0.6s_ease-out]">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium">
            <ShieldIcon className="h-4 w-4" />
            Dipercaya sejak 2015
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Konseling dengan psikolog{" "}
            <span className="text-accent">profesional</span> dan terpercaya
          </h1>

          <p className="mt-5 max-w-xl text-lg text-brand-dark-foreground/80">
            Temukan dukungan di setiap langkah perjalanan kesehatan mentalmu.
            Pilih psikolog berlisensi sesuai preferensi, pengalaman, dan topik
            keahlian yang kamu butuhkan.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="accent" size="lg">
              <Link to="/psikolog">
                Buat Janji Konseling
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="border border-white/20 bg-white/10 text-white hover:bg-white/20"
            >
              <Link to="/#layanan">
                <VideoIcon className="h-5 w-5" />
                Lihat Layanan
              </Link>
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {TRUST.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 text-sm text-brand-dark-foreground/80"
              >
                <CheckIcon className="h-4 w-4 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative animate-[fade-up_0.8s_ease-out]">
          <div className="relative mx-auto max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <img
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=70"
              alt="Sesi konseling bersama psikolog profesional"
              width={900}
              height={600}
              className="aspect-[3/2] w-full rounded-2xl object-cover"
              loading="eager"
            />
            <div className="mt-5 rounded-2xl bg-white/10 p-4">
              <p className="text-sm font-semibold">Kamu tidak sendirian</p>
              <p className="mt-1 text-sm text-brand-dark-foreground/75">
                Lebih dari 2,5 juta cerita telah dipercayakan kepada Ibunda.id.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
