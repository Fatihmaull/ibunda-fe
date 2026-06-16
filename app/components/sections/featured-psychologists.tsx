import { Link } from "@remix-run/react";

import { Container } from "~/components/layout/container";
import { PsychologistCard } from "~/components/psychologist/psychologist-card";
import { SectionHeading } from "~/components/sections/section-heading";
import { Button } from "~/components/ui/button";
import { ArrowRightIcon } from "~/components/ui/icons";
import type { PsychologistListItem } from "~/services/psychologists.server";

export function FeaturedPsychologists({
  psychologists,
}: {
  psychologists: PsychologistListItem[];
}) {
  return (
    <section className="bg-muted/40 py-20">
      <Container>
        <SectionHeading
          eyebrow="Psikolog Kami"
          title="Pilih psikolog yang cocok dengan dirimu"
          description="Apa pun masalahmu, psikolog Ibunda.id siap mendengarkan. Bebas pilih sesuai preferensi dan keahlian."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {psychologists.map((p) => (
            <PsychologistCard key={p.id} p={p} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild size="lg">
            <Link to="/psikolog">
              Lihat Semua Psikolog
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
