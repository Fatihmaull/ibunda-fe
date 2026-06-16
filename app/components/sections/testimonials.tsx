import { useRef } from "react";

import { Container } from "~/components/layout/container";
import { SectionHeading } from "~/components/sections/section-heading";
import { Badge } from "~/components/ui/badge";
import { Card } from "~/components/ui/card";
import { ChevronLeftIcon, ChevronRightIcon } from "~/components/ui/icons";

const TESTIMONIALS = [
  {
    initials: "LP",
    service: "e-Counseling",
    text: "Psikolognya sangat sabar dan membuat saya nyaman bercerita. Saya merasa benar-benar didengar.",
    date: "Mei 2026",
  },
  {
    initials: "CH",
    service: "Counseling Corner",
    text: "Awalnya ragu, tapi setelah sesi pertama saya jadi lebih lega. Prosesnya mudah dan privasi terjaga.",
    date: "April 2026",
  },
  {
    initials: "EA",
    service: "e-Counseling",
    text: "Insight yang diberikan sangat aplikatif untuk kehidupan sehari-hari. Sangat direkomendasikan!",
    date: "Mei 2026",
  },
  {
    initials: "AQ",
    service: "Couple Counseling",
    text: "Kami berdua jadi lebih saling memahami. Terima kasih Ibunda.id sudah jadi ruang aman kami.",
    date: "Maret 2026",
  },
];

export function Testimonials() {
  const trackRef = useRef<HTMLUListElement>(null);

  function scroll(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * (track.clientWidth * 0.8), behavior: "smooth" });
  }

  return (
    <section id="testimoni" className="scroll-mt-24 bg-muted/40 py-20">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Testimoni"
            title="Kata mereka yang telah berproses"
            description="Kisah #PejuangKesehatanMental yang sudah menggunakan layanan Ibunda.id. Ceritamu juga layak didengar."
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Testimoni sebelumnya"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Testimoni berikutnya"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>

        <ul
          ref={trackRef}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TESTIMONIALS.map((t) => (
            <li
              key={t.initials + t.date}
              className="w-[85%] shrink-0 snap-start sm:w-[45%] lg:w-[31%]"
            >
              <Card className="flex h-full flex-col gap-4 p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-primary-soft font-bold text-primary">
                    {t.initials}
                  </span>
                  <Badge variant="primary">{t.service}</Badge>
                </div>
                <p className="flex-1 text-sm leading-relaxed text-foreground/90">
                  &ldquo;{t.text}&rdquo;
                </p>
                <p className="text-xs text-muted-foreground">{t.date}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
