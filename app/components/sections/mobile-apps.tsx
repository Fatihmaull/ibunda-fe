import { Container } from "~/components/layout/container";
import { SectionHeading } from "~/components/sections/section-heading";
import { Button } from "~/components/ui/button";
import { CheckIcon } from "~/components/ui/icons";

const APP_FEATURES = [
  "Konseling online & tatap muka",
  "Mood Tracker harian",
  "Tes psikologi instan",
];

export function MobileApps() {
  return (
    <section className="overflow-hidden border-y border-border bg-card py-20">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Mobile Apps Telah Hadir"
            title="Ibunda.id di genggamanmu"
            description="Sekarang, ibunda.id hadir lebih dekat lewat aplikasi mobile. Kami ingin jadi ruang aman di genggamanmu, tempat kamu bisa didengar dan didampingi setiap saat."
          />
          <ul className="mt-8 space-y-3">
            {APP_FEATURES.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm text-muted-foreground"
              >
                <CheckIcon className="h-4 w-4 shrink-0 text-accent" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="accent">
              <a
                href="https://play.google.com/store/apps/details?id=id.ibunda.wellmev1"
                target="_blank"
                rel="noreferrer"
              >
                Google Play
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="https://ibunda.id/" target="_blank" rel="noreferrer">
                App Store
              </a>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-primary/10 blur-2xl"
          />
          <div className="relative rounded-[2rem] border border-border bg-muted/50 p-4 shadow-[var(--shadow-card)]">
            <div className="overflow-hidden rounded-[1.5rem] bg-brand-dark p-6 text-brand-dark-foreground">
              <p className="font-[Pacifico,cursive] text-2xl text-primary">
                Ibunda
              </p>
              <p className="mt-2 text-sm text-brand-dark-foreground/75">
                Wellme by Ibunda.id
              </p>
              <div className="mt-6 space-y-3">
                {["Konseling Premium", "Mood Tracker", "Match Expert"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-xl bg-white/10 px-4 py-3 text-sm font-medium"
                    >
                      {item}
                    </div>
                  ),
                )}
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="grid h-20 place-items-center rounded-xl border border-dashed border-border bg-background text-xs text-muted-foreground">
                QR Android
              </div>
              <div className="grid h-20 place-items-center rounded-xl border border-dashed border-border bg-background text-xs text-muted-foreground">
                QR iOS
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
