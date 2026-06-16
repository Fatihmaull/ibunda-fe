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
    <section className="bg-[#F3F4F6] py-20 dark:bg-muted/40">
      <Container>
        <SectionHeading
          eyebrow="Psikolog Kami"
          title="Pilih psikolog yang cocok dengan dirimu"
          description="Apa pun masalahmu, psikolog Ibunda.id siap mendengarkan. Bebas pilih sesuai preferensi dan keahlian."
        />

        <div className="relative mt-12">
          <div className="flex gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {psychologists.map((p) => (
              <div
                key={p.id}
                className="w-[min(100%,320px)] shrink-0 sm:w-[340px]"
              >
                <PsychologistCard p={p} variant="carousel" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <Button asChild size="lg" variant="accent">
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
