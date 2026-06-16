# Ibunda.id — Frontend Technical Test

A responsive recreation of selected [Ibunda.id](https://ibunda.id) pages, built with **React + Remix v2**. The project slices the existing UI and layers on thoughtful, rational UX improvements.

> Live demo: https://ibunda-tau.vercel.app

## Pages

| Route | Description |
| --- | --- |
| `/` | Landing page — hero, animated stats, services, featured psychologists, testimonials carousel, CTA |
| `/psikolog` | Psychologist list — day / time / search / sort filters, result chips, skeleton loading, empty state |
| `/psikolog/:slug` | Psychologist detail — profile, license, bio, education, expertise, interactive schedule booker, reviews |
| `/checkout` | Checkout — appointment summary, payment methods, voucher, payment summary, confirmation |

## Tech stack

- **Remix v2** (`@remix-run/*`) on **Vite** — file-based routing, `loader`/`action` data flow, SSR
- **Tailwind CSS v4** — CSS-first design tokens (`@theme`), semantic colors in OKLCH, class-based dark mode
- **TypeScript** (strict), **ESLint** (incl. `jsx-a11y`), **Prettier**
- **`@vercel/remix`** preset for zero-config Vercel deployment

## Architecture

```
app/
  routes/            # _index, psikolog._index, psikolog.$slug, checkout
  components/
    ui/              # Button, Card, Badge, Input/Select, Skeleton, icons, ThemeToggle, StatCounter
    layout/          # Header, Footer, Container, Logo, SiteShell
    sections/        # Landing sections (Hero, Stats, Services, Testimonials, ...)
    psychologist/    # PsychologistCard, FilterBar, RatingDisplay, ScheduleBooker
    checkout/        # CheckoutView
  context/           # booking-context (client booking state)
  services/          # psychologists.server.ts (async, API-like data layer)
  data/              # typed dummy data
  lib/               # cn(), IDR + date formatters
docs/                # research artifacts (intent rubric, resource map, UX plan, skills)
```

Design principles: shared UI primitives reused everywhere, one source of truth for data via a service module, and clear separation between routes (data) / sections (composition) / ui (presentation).

## Plus points implemented

- **API integration** — loaders/actions consume an async service module (`psychologists.server.ts`) that mirrors a real API contract and can be swapped for `fetch`.
- **State management** — `BookingContext` holds the in-progress booking and persists it to `sessionStorage`; list filters use URL search params (shareable/bookmarkable).
- **Animations / micro-interactions** — count-up stats, card hover lifts, fade-up entrances, mobile menu transition — all `prefers-reduced-motion` aware.
- **Better UX** — skeleton loaders, empty/error states, active-filter chips, sticky booking CTAs, voucher feedback, success confirmation with booking code.
- **Accessibility** — semantic landmarks, skip link, labelled inputs, `aria-live` regions, visible focus rings, `lang="id"`, 24px+ targets, reduced-motion support.
- **Performance** — route-based code splitting, lazy/`fetchPriority` images, no barrel imports, memo-friendly component structure (guided by the `vercel-react-best-practices` skill).
- **Dark mode** — class-based, persisted, no flash-of-incorrect-theme (inline init script).
- **Creative but rational UI** — refined teal/amber design system, consistent rounded-2xl cards, soft shadows.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # production build (Remix + Vercel preset)
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## Submission

- **Live URL:** https://ibunda-tau.vercel.app
- **GitLab:** create a new project on GitLab, then push:

```bash
git remote add origin https://gitlab.com/<your-username>/ibunda.git
git push -u origin main
```

Invite reviewers `@adnanimamhidayat` and `@febridk` on the GitLab project.

## Deployment (Vercel)

The project is Vercel-ready via the `@vercel/remix` preset in `vite.config.ts` — no `server.js` or `vercel.json` needed.

1. Push the repo to Git.
2. Import the repo at vercel.com (framework auto-detected as Remix).
3. Deploy. Update the live URL at the top of this README.

## Notes

- Data is static/dummy (allowed by the brief) but served through an async service layer to keep the API swap trivial.
- UI is recreated from public Ibunda.id pages for evaluation purposes only.
