import { Link } from "@remix-run/react";

import { Container } from "~/components/layout/container";
import { Logo } from "~/components/layout/logo";

const COLUMNS = [
  {
    title: "Lokasi",
    links: ["Jakarta Selatan", "Bandung", "Semarang", "Bali", "Yogyakarta", "Surabaya"],
  },
  {
    title: "Layanan",
    links: [
      "Konseling Individu",
      "Konseling Pasangan",
      "Konseling Keluarga",
      "Konseling Online",
      "Konseling Offline",
      "Konseling Gratis",
    ],
  },
  {
    title: "Kenali Kami",
    links: ["Tentang Kami", "FAQ", "Bantuan", "Hubungi Kami", "Partnership", "Karir"],
  },
  {
    title: "Lainnya",
    links: [
      "Artikel Kesehatan Mental",
      "Tes Psikologi Gratis",
      "Tes Kesehatan Mental Online",
      "For Corporate",
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-20 bg-brand-dark text-brand-dark-foreground">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Logo className="text-brand-dark-foreground" />
            <p className="mt-4 max-w-xs text-sm text-brand-dark-foreground/70">
              Ruang aman untuk bercerita bersama psikolog profesional berlisensi.
              Ceritamu layak didengar.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-dark-foreground/90">
                {col.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      to="/psikolog"
                      className="text-sm text-brand-dark-foreground/70 transition-colors hover:text-brand-dark-foreground"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-sm text-brand-dark-foreground/70">
          <p className="font-semibold text-brand-dark-foreground">
            PT IBUNDA SEHAT MENTAL
          </p>
          <p className="mt-1">
            Jalan Kemang Dalam X D No.14 5, Mampang Prapatan, Jakarta Selatan
            12540
          </p>
          <p className="mt-4">
            &copy; {new Date().getFullYear()} Ibunda.id. Dibuat ulang untuk
            keperluan technical test.
          </p>
        </div>
      </Container>
    </footer>
  );
}
