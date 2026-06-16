import { Link, NavLink, useLocation } from "@remix-run/react";
import { useEffect, useState } from "react";

import { Container } from "~/components/layout/container";
import { Logo } from "~/components/layout/logo";
import { Button } from "~/components/ui/button";
import { CloseIcon, MenuIcon } from "~/components/ui/icons";
import { ThemeToggle } from "~/components/ui/theme-toggle";
import { cn } from "~/lib/utils";

const NAV_LINKS = [
  { to: "/#layanan", label: "Konseling" },
  { to: "/psikolog", label: "Tes Psikologi", end: false },
  { to: "/#layanan", label: "Tentang Kami" },
  { to: "/psikolog", label: "List Psikolog" },
  { to: "/#layanan", label: "For Corporate", accent: "corporate" as const },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-transparent bg-background/90 backdrop-blur transition-shadow",
        scrolled && "border-border shadow-sm",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-3 lg:gap-6">
        <Logo />

        <nav aria-label="Utama" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    cn(
                      "rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-muted",
                      link.accent === "corporate"
                        ? "text-destructive hover:text-destructive"
                        : "text-muted-foreground hover:text-foreground",
                      isActive &&
                        link.accent !== "corporate" &&
                        "bg-primary-soft text-primary",
                    )
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Button asChild variant="primary" size="sm">
            <Link to="/psikolog">Masuk</Link>
          </Button>
          <Button asChild variant="accent" size="sm">
            <Link to="/psikolog">Booking Sesi</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Button asChild variant="accent" size="sm" className="hidden sm:inline-flex">
            <Link to="/psikolog">Booking</Link>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </Container>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Tutup menu"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="fixed inset-0 top-16 z-40 bg-foreground/20 lg:hidden"
          />
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-16 z-50 origin-top animate-[scale-in_0.2s_ease-out] border-b border-border bg-background p-4 shadow-lg lg:hidden"
          >
            <nav aria-label="Menu seluler">
              <ul className="flex flex-col gap-1">
                <li>
                  <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                      cn(
                        "block rounded-xl px-4 py-3 text-base font-medium text-foreground hover:bg-muted",
                        isActive && "bg-primary-soft text-primary",
                      )
                    }
                  >
                    Beranda
                  </NavLink>
                </li>
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        cn(
                          "block rounded-xl px-4 py-3 text-base font-medium hover:bg-muted",
                          link.accent === "corporate"
                            ? "text-destructive"
                            : "text-foreground",
                          isActive &&
                            link.accent !== "corporate" &&
                            "bg-primary-soft text-primary",
                        )
                      }
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button asChild variant="primary">
                <Link to="/psikolog">Masuk</Link>
              </Button>
              <Button asChild variant="accent">
                <Link to="/psikolog">Booking Sesi</Link>
              </Button>
            </div>
          </div>
        </>
      ) : null}
    </header>
  );
}
