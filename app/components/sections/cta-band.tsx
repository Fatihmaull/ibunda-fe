import { Link } from "@remix-run/react";

import { Container } from "~/components/layout/container";
import { Button } from "~/components/ui/button";
import { ArrowRightIcon } from "~/components/ui/icons";

export function CtaBand() {
  return (
    <section className="py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-brand-dark px-6 py-14 text-center text-brand-dark-foreground sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
          />
          <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">
            Mulai perjalanan pulihmu hari ini
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-brand-dark-foreground/80">
            Pilih psikolog yang tepat, atur jadwal sesuai waktumu, dan mulai
            bercerita di ruang yang aman.
          </p>
          <div className="relative mt-8 flex justify-center">
            <Button asChild variant="accent" size="lg">
              <Link to="/psikolog">
                Cari Psikolog Sekarang
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
