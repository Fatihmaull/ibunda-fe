import { Link } from "@remix-run/react";

import { Container } from "~/components/layout/container";
import { Logo } from "~/components/layout/logo";
import { Button } from "~/components/ui/button";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "~/components/ui/icons";

const COLUMNS = [
  {
    title: "Lokasi",
    links: [
      "Jakarta Selatan",
      "Bandung",
      "Semarang",
      "Bali",
      "Yogyakarta",
      "Surabaya",
    ],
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
    links: [
      "Tentang Kami",
      "FAQ",
      "Bantuan",
      "Hubungi Kami",
      "Partnership",
      "Karir",
    ],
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

const SOCIAL = [
  { label: "YouTube", href: "https://www.youtube.com/@ibunda", Icon: YoutubeIcon },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ibunda.id/",
    Icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/ibunda.id/",
    Icon: FacebookIcon,
  },
];

export function Footer() {
  return (
    <footer className="mt-20 bg-brand-dark text-brand-dark-foreground">
      <Container className="py-14">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h2 className="text-lg font-bold">
            Gabung grup #PejuangKesehatanMental
          </h2>
          <p className="mt-2 max-w-xl text-sm text-brand-dark-foreground/75">
            Butuh teman cerita dan informasi terbaru seputar kesehatan mental?
            Yuk, gabung grup WhatsApp!
          </p>
          <Button asChild variant="accent" className="mt-5">
            <a
              href="https://ibunda.id/"
              target="_blank"
              rel="noreferrer"
            >
              Join Group
            </a>
          </Button>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Logo className="text-brand-dark-foreground [&_span:first-child]:text-brand-dark-foreground" />
            <p className="mt-4 max-w-xs text-sm text-brand-dark-foreground/70">
              Ruang aman untuk bercerita bersama psikolog profesional berlisensi.
              Ceritamu layak didengar.
            </p>
            <ul className="mt-5 flex gap-3">
              {SOCIAL.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-brand-dark-foreground transition-colors hover:bg-white/20"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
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
          <p className="mt-2">
            <a
              href="mailto:konseling@ibunda.id"
              className="hover:text-brand-dark-foreground"
            >
              konseling@ibunda.id
            </a>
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
