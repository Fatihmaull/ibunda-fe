import { Container } from "~/components/layout/container";
import { StatCounter } from "~/components/ui/stat-counter";

const STATS = [
  {
    value: 2.5,
    suffix: " juta+",
    decimals: 1,
    label: "Cerita telah dipercayakan kepada Ibunda.id sejak 2015",
  },
  {
    value: 100,
    suffix: "+",
    decimals: 0,
    label: "Praktisi profesional berlisensi dan beragam keahlian tersedia",
  },
  {
    value: 98,
    suffix: "%",
    decimals: 0,
    label: "#PejuangKesehatanMental merasa puas setelah konseling",
  },
  {
    value: 60,
    suffix: "%",
    decimals: 0,
    label: "#PejuangKesehatanMental rutin konseling kembali setiap bulannya",
  },
];

export function Stats() {
  return (
    <section aria-label="Statistik Ibunda.id" className="border-b border-border bg-[#F3F4F6] dark:bg-muted/40">
      <Container className="grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center sm:text-left">
            <p className="text-3xl font-extrabold text-primary sm:text-4xl">
              <StatCounter
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals}
              />
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
