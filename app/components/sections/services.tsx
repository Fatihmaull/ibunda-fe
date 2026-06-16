import { Container } from "~/components/layout/container";
import { SectionHeading } from "~/components/sections/section-heading";
import { Card } from "~/components/ui/card";
import {
  CalendarIcon,
  HeartIcon,
  SparklesIcon,
  ShieldIcon,
  ThumbsUpIcon,
  VideoIcon,
} from "~/components/ui/icons";

const SERVICES = [
  {
    icon: ShieldIcon,
    title: "Konseling Premium",
    description:
      "Bersama psikolog profesional, kamu bisa cerita apa pun dengan aman dan nyaman.",
  },
  {
    icon: HeartIcon,
    title: "Konseling Free",
    description:
      "Kesehatan mental adalah hak semua orang. Dapatkan ruang bercerita tanpa beban.",
  },
  {
    icon: SparklesIcon,
    title: "Match Expert",
    description:
      "Temukan psikolog yang paling sesuai untukmu, nyaman, dan siap mendampingi.",
  },
  {
    icon: VideoIcon,
    title: "Kelas Online",
    description:
      "Akses kelas kesehatan mental secara instan kapan pun kamu membutuhkannya.",
  },
  {
    icon: ThumbsUpIcon,
    title: "Mood Tracker",
    description:
      "Cek suasana hatimu setiap hari dan kenali pola emosi dari waktu ke waktu.",
  },
  {
    icon: CalendarIcon,
    title: "Tes Psikologis",
    description:
      "Kenali dirimu lebih jauh agar lebih mudah memahami pikiran dan emosimu.",
  },
];

export function Services() {
  return (
    <section id="layanan" className="scroll-mt-24 py-20">
      <Container>
        <SectionHeading
          eyebrow="Layanan Kami"
          title="Layanan Konseling Ibunda.id"
          description="Temukan dukungan dan pemahaman di setiap langkah perjalanan kesehatan mentalmu bersama Ibunda.id."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: IconComponent, title, description }) => (
            <li key={title}>
              <Card className="h-full p-6 transition-transform duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <IconComponent className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {description}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
