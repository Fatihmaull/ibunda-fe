import { Container } from "~/components/layout/container";
import { SectionHeading } from "~/components/sections/section-heading";
import { Badge } from "~/components/ui/badge";
import { Card } from "~/components/ui/card";

const OTHERS = [
  {
    name: "WorkMe by Ibunda.id",
    tag: "Untuk Perusahaan",
    description:
      "Layanan kesehatan mental untuk perusahaan dengan misi mewujudkan tempat kerja yang mendukung kesejahteraan mental para karyawan.",
  },
  {
    name: "InsightMe by Ibunda.id",
    tag: "Edukasi",
    description:
      "Platform edukasi kesehatan mental dari Ibunda.id untuk membantumu berproses, memahami, dan mengembangkan diri.",
  },
];

export function OtherServices() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Ekosistem Ibunda"
          title="Layanan lainnya dari Ibunda.id"
          description="Beberapa pilihan layanan untuk menjawab kebutuhan kesehatan mentalmu."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {OTHERS.map((item) => (
            <Card
              key={item.name}
              className="flex flex-col gap-3 p-8 transition-shadow hover:shadow-[var(--shadow-soft)]"
            >
              <Badge variant="primary" className="w-fit">
                {item.tag}
              </Badge>
              <h3 className="text-2xl font-bold">{item.name}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
