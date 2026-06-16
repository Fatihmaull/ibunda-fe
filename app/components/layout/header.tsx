import { Link, NavLink, useLocation } from "@remix-run/react";
import { useEffect, useState } from "react";

import { Container } from "~/components/layout/container";
import { Logo } from "~/components/layout/logo";
import { Button } from "~/components/ui/button";
import { CloseIcon, MenuIcon } from "~/components/ui/icons";
import { ThemeToggle } from "~/components/ui/theme-toggle";
import { cn } from "~/lib/utils";

const NAV_LINKS = [
  { to: "/", label: "Beranda", end: true },
  { to: "/psikolog", label: "List Psikolog" },
  { to: "/#layanan", label: "Konseling" },
  { to: "/#testimoni", label: "Testimoni" },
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
        "sticky top-0 z-50 border-b border-transparent bg-background/80 backdrop-blur transition-shadow",
        scrolled && "border-border shadow-sm",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Utama" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    cn(
                      "rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                      isActive && "bg-primary-soft text-primary",
                    )
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button asChild variant="ghost" size="sm">
            <Link to="/psikolog">Masuk</Link>
          </Button>
          <Button asChild variant="accent" size="sm">
            <Link to="/psikolog">Booking Sesi</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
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
            className="fixed inset-0 top-16 z-40 bg-foreground/20 md:hidden"
          />
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-16 z-50 origin-top animate-[scale-in_0.2s_ease-out] border-b border-border bg-background p-4 shadow-lg md:hidden"
          >
            <nav aria-label="Menu seluler">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.end}
                      className={({ isActive }) =>
                        cn(
                          "block rounded-xl px-4 py-3 text-base font-medium text-foreground hover:bg-muted",
                          isActive && "bg-primary-soft text-primary",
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
              <Button asChild variant="outline">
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
