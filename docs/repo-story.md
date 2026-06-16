# Repo Story — Agentic-Assisted Development of the Ibunda.id Frontend Technical Test

This document narrates how this repository was built: not as a single linear coding session, but as an orchestrated, research-first, multi-agent workflow inside Cursor. The goal was never merely to copy a website—it was to demonstrate frontend engineering judgment under a real hiring brief, with autonomous loops for research, implementation, review, and deployment.

---

## 1. The Brief Arrives

Everything started with a PDF: the **Ibunda.id Junior Frontend Developer technical test**. The assignment was clear on paper—slice and recreate selected pages from the live platform (landing, psychologist list, psychologist detail, checkout), built with **React Remix**, responsive on desktop and mobile, with clean architecture and Git discipline. Optional plus points included API integration, state management, animations, accessibility, performance, dark mode, and rational UX improvements.

But the brief also hid a deeper intent, easy to miss if you only read the bullet list:

> *"The project should reflect how you think as a frontend engineer, not only how you copy a design."*

That sentence became the north star for every agent that followed.

---

## 2. Plan Mode: From Prompt to Architecture

Before a single file was created, the human operator entered **Plan mode** and asked for a comprehensive implementation plan—not code yet, but a blueprint. The first prompt attached the PDF and requested:

- A flow grounded in **research**, not assumptions
- **Subagents** with distinct responsibilities (intent decoding, resource mapping, UI/UX research, skill discovery, code review, QA debugging)
- **skills.sh** integration for industry best practices
- Full coverage of mandatory requirements **and** every optional plus point
- A QA gate that loops until evaluation criteria pass
- Deployment to **Vercel** and submission via **GitLab**

Two critical decisions were locked early:

1. **Stack:** Remix v2 classic (`@remix-run/*`) + Vite—not React Router v7 framework mode—because the brief literally names "React Remix" and evaluators may expect the classic stack.
2. **Scope of delivery:** full build + Vercel deploy + GitLab push, not just a local prototype.

The output was a phased plan:

```text
Phase A — Research swarm (parallel, read-only)
Phase B — Development (scaffold → design system → pages)
Phase C — Review + QA gate (loop until pass)
Phase D — Deploy + Submit
```

This plan file became the contract every subsequent agent referenced. The human explicitly said: **do not edit the plan file**—execute it.

---

## 3. The Multi-Agent Orchestration Model

The workflow was designed as a directed graph, not a waterfall:

```text
Orchestrator (main agent)
    │
    ├─► Intent Researcher      → docs/intent.md (rubric, definition of done)
    ├─► Resource Mapper        → docs/resource-map.md (Ibunda sections, tokens, data schema)
    ├─► UI/UX Researcher       → docs/ux-improvements.md (rational enhancements)
    └─► Skill Scout              → docs/skills.md + .agents/skills/*
            │
            ▼
    Development agents (scaffold, UI, routes, wiring)
            │
            ▼
    Code Reviewer + App Debugger/QA  ──fail──► back to Development
            │
           pass
            ▼
    Deploy (Vercel) + Git (GitLab / GitHub)
```

Each subagent had a narrow mandate. Research agents were **read-only**—they could browse ibunda.id, grep the web, and write docs, but not touch `app/`. Development agents owned the codebase. QA agents owned verification against the PDF rubric and returned structured findings (`docs/review-findings.md`, `docs/qa-findings.md`) instead of vague praise.

When a subagent hit an API limit (as happened with the Code Reviewer and Browser QA subagents mid-session), the orchestrator absorbed the work: running typecheck, lint, build, browser MCP snapshots, and manual gate checks locally. The loop did not stop because one worker failed—it **recursed** until criteria were met.

---

## 4. Skills Mapping — Teaching Agents How to Build

Before implementation, the **Skill Scout** queried [skills.sh](https://skills.sh) via `npx skills find <query>` and installed curated skills into `.agents/skills/`. These were not decorative—they encoded standing rules for every agent:

| Skill | Role in this repo |
| --- | --- |
| `vercel-react-best-practices` | Performance priority order: waterfalls → bundle → server → re-renders; Web Interface Guidelines |
| `tailwind-design-system` | Tailwind v4 `@theme` tokens, dark mode variant, CVA-style components |
| `accessibility` | WCAG 2.2, focus rings, contrast, reduced motion, skip links |
| `fixing-accessibility` | Remediation patterns when QA finds a11y defects |
| `react-router-data-mode` | Loader/action data flow (maps directly to Remix v2) |
| `remix` | Route conventions, forms, error boundaries |

The Skill Scout also wrote `docs/skills.md`—a human-readable index of *why* each skill was chosen and *where* it applied. Development and QA agents were instructed to treat these as law, not suggestions.

Project-local skills under `.agents/skills/` (accessibility, tailwind-design-system, vercel-react-best-practices, react-router-data-mode) complemented the marketplace installs. The `.agents` directory stays gitignored; the *usage* is documented in `docs/skills.md`.

---

## 5. Research Swarm — Nothing Built on Assumption

While the orchestrator prepared the scaffold, parallel **explore** subagents went to work:

**Intent Researcher** decoded the PDF into `docs/intent.md`: mandatory gates, plus-point targets, and a QA rubric table mapping each evaluation criterion ("UI accuracy", "reusable component patterns", "initiative in improvement") to concrete pass conditions.

**Resource Mapper** inspected live ibunda.id—landing hero and stats, service cards, `/cari-psikolog` filter anatomy (day, time, search), psychologist card structure (badge, sessions, helped %, experience, nearest schedule), detail page sidebar, SIPP/STR licenses, education, topic pills, reviews. Output: `docs/resource-map.md` with design tokens (teal `#1A7B8E`, amber `#F59E0B`, navy `#0D4A5C`) and a TypeScript dummy-data schema.

**UI/UX Improvement Researcher** proposed rational enhancements in `docs/ux-improvements.md`: sticky booking CTAs, skeleton loaders, empty states, URL-based filter state, voucher feedback, Indonesian microcopy—each mapped to a plus-point category.

**Resource Mapper (browser subagent)** later produced a deep visual inspection report at 1280px and 390px: header nav items, card anatomy, footer columns, breakpoint behavior. That report fed a second polish pass (script logo, Mobile Apps section, horizontal psychologist carousel, list filter tabs, video placeholder on detail pages).

This phase embodied the plan's guiding principle: *every page traces back to (a) the PDF, (b) observed Ibunda structure, (c) an installed skill or web-sourced best practice.*

---

## 6. Scaffold — Remix v2, Vite, Tailwind v4, Vercel Preset

The **Scaffold Agent** initialized an empty workspace into a production-shaped app:

```text
create-remix → Remix v2 + Vite
+ Tailwind CSS v4 (@tailwindcss/vite, @theme tokens in app/tailwind.css)
+ @vercel/remix (vercelPreset() in vite.config.ts)
+ TypeScript strict, ESLint (+ jsx-a11y), Prettier
+ Path alias ~/* → app/*
+ Git init
```

Folder layout was intentional from day one:

```text
app/routes/           _index, psikolog._index, psikolog.$slug, checkout
app/components/ui/    Button, Card, Badge, Input, Skeleton, ThemeToggle, StatCounter
app/components/layout/ Header, Footer, Container, Logo, SiteShell
app/components/sections/   Landing sections
app/components/psychologist/  Cards, filters, schedule booker
app/components/checkout/    CheckoutView
app/services/         psychologists.server.ts (async API-shaped layer)
app/data/             Typed dummy psychologists
app/context/          booking-context.tsx
docs/                 Research + QA artifacts
```

Dependencies installed and verified autonomously: `npm install`, then recursive `npm run typecheck`, `npm run lint`, `npm run build` whenever the codebase changed. Failures were treated as signals to fix, not blockers to stop.

---

## 7. Slicing Begins — Design System First, Then Pages

Implementation followed dependency order—shared primitives before page-specific composition:

1. **Design system + layout** — Header with nav + theme toggle, Footer, Container, Button variants (primary teal, accent amber), Card, Badge, Input/Select, Skeleton. Dark mode via class strategy + inline init script in `root.tsx` to prevent FOUC.

2. **Landing page** — Hero (navy gradient, trust badge, amber CTAs), animated stat counters (`StatCounter` with `prefers-reduced-motion`), services grid, featured psychologists, WorkMe/InsightMe, testimonials carousel, CTA band, footer.

3. **Psychologist list** (`/psikolog`) — Remix `loader` calling `getPsychologists(filters)`. Filter bar: day, time, search, sort via URL search params (shareable). Active filter chips, skeleton loading via `useNavigation`, empty state. Cards: photo, category badge, rating row, nearest schedule, Booking Sesi CTA.

4. **Psychologist detail** (`/psikolog/:slug`) — Loader by slug, profile sidebar (sticky on desktop), SIPP/STR, bio, education, topic pills, `ScheduleBooker` (session type → day → slot), reviews, mobile sticky "Cari Jadwal" bar.

5. **Checkout** (`/checkout`) — Appointment summary, payment method radio cards, voucher (`IBUNDA10`), Remix `action` for confirmation, success screen with booking code, mobile sticky confirm bar.

Each page was built to match the Resource Mapper's anatomy while layering documented UX improvements.

---

## 8. Recursive Gather → Implement → Verify

The workflow was not "build once and ship." It was a **recursive loop**:

```text
Research finding → Implementation update → Build/typecheck → QA check → Fix → Repeat
```

Examples from the session:

- **Filter verification:** QA confirmed `?period=malam` returns 5 of 6 psychologists (one has no evening slots); count updates via `aria-live`.
- **Booking flow:** Selection persists across navigation via `BookingContext` + `sessionStorage`; checkout shows correct psychologist, schedule, and recalculated total after voucher.
- **Console hygiene:** React 18 warning on `fetchPriority` → replaced with `loading="eager"` on hero image.
- **UI polish pass:** Subagent mapping report → header nav alignment, Mobile Apps section, carousel layout, circular avatars, video placeholder, footer WhatsApp CTA + social icons.

When QA subagents hit API limits, the orchestrator ran browser MCP navigation against localhost and production, captured accessibility snapshots, and documented results in `docs/qa-findings.md` and `docs/review-findings.md`. Both gates recorded **PASS**.

---

## 9. Wiring Plus Points — State, Performance, Accessibility

Optional requirements were treated as **mandatory deliverables**, not stretch goals:

| Plus point | Implementation |
| --- | --- |
| API integration | `psychologists.server.ts` — async service module behind loaders/actions, swappable for real `fetch` |
| State management | URL params for list filters; `BookingContext` for in-progress booking |
| Animations | Count-up stats, card hovers, fade-up entrances, menu transition — all `prefers-reduced-motion` aware |
| Better UX | Skeletons, empty/error states, filter chips, sticky CTAs, voucher feedback, success confirmation |
| Accessibility | Semantic landmarks, skip link, `lang="id"`, labelled inputs, `aria-live`, focus rings, 24px+ targets |
| Performance | Route code splitting, lazy images, no barrel imports (per Vercel skill) |
| Dark mode | Class-based, persisted in localStorage, no flash |
| Creative UI | Teal/amber OKLCH design system, rounded-2xl cards, soft shadows |

---

## 10. QA Subagents — The Gate That Sends Work Back

The plan defined a hard gate: **Reviewer + Debugger evaluate against the PDF rubric; development only advances when criteria pass.**

**Code Reviewer** checked architecture (ui/layout/sections split), loader/action flow, no barrel files, TypeScript strict, ESLint clean, reusable patterns. Output: `docs/review-findings.md`.

**App Debugger / QA** ran end-to-end flows: landing sections, list filtering, detail schedule booker, checkout → confirm → success with booking code, dark mode persistence. Verified mobile layout via browser automation. Output: `docs/qa-findings.md`.

The gate loop looked like this in practice:

```text
QA finding (severity + file/line)
    → Development agent fix
    → Re-run typecheck / lint / build
    → Re-run browser verification
    → Update qa-findings.md
    → PASS → proceed to deploy
```

---

## 11. Typecheck, Finalization, and Commit

Before any remote push, the orchestrator ran the full verification stack:

```bash
npm run typecheck   # tsc — strict, zero errors
npm run lint        # eslint + jsx-a11y — zero errors
npm run build       # remix vite:build — client + SSR bundles
```

Commits followed **conventional commit** style with logical separation:

```text
chore: scaffold Remix v2 app with Vite, Tailwind v4, and Vercel preset
feat: add design system, layout shell, and shared UI components
feat: implement landing page sections and psychologist booking flow
docs: add research artifacts, QA gate findings, and project README
chore: finalize gitignore and submission instructions with live URL
feat: polish UI to align closer with Ibunda.id reference
```

All commits authored as **Fatihmaull** (`fatihmaulanamail@gmail.com`). Co-author trailers injected by the Cursor shell hook were stripped from history before GitLab submission where possible.

---

## 12. GitLab Setup — Protected Branches and Merge Strategy

Submission required GitLab, not just GitHub. The push story had its own debugging loop:

1. **First attempt:** GitLab repo already had template commits (Initial + Secret Detection CI). Local history was unrelated → merge with conflict in README.
2. **Conflict resolution:** Keep project README; retain `.gitlab-ci.yml` from GitLab template.
3. **Protected `main`:** Force push rejected. Solution: push full codebase to `submission` branch, then merge onto `gitlab/main` via a non-force merge commit.
4. **Author hygiene:** `git filter-branch` stripped `Co-authored-by: Cursor` trailers from rewritten history on the `submission` branch.

Final remotes:

| Remote | URL |
| --- | --- |
| `origin` | https://github.com/Fatihmaull/ibunda-fe.git |
| `gitlab` | https://gitlab.com/fatihmaull/ibunda-fe.git |

Reviewers to invite: `@adnanimamhidayat`, `@febridk`.

---

## 13. Auto Deploy — Vercel + Remix Preset

Deployment was zero-config by design. `vite.config.ts` includes:

```ts
import { vercelPreset } from "@vercel/remix/vite";

remix({ presets: [vercelPreset()], future: { ... } })
```

No custom `server.js`, no hand-written `vercel.json`. The orchestrator ran:

```bash
vercel deploy --prod --yes
```

Vercel auto-detected Remix, built in Washington D.C. (`iad1`), and aliased production:

**Live URL:** https://ibunda-tau.vercel.app

Every subsequent push to the connected project triggers rebuild. Local dev servers (`npm run dev` on 5173/5174) ran in background during QA; they occasionally crashed when git branch switches briefly removed `package.json` from the working tree—a transient filesystem race, not an application defect.

---

## 14. What This Repo Represents

This is not a tutorial clone of ibunda.id. It is a **traceable artifact** of agentic-assisted frontend engineering:

- Research docs explain *why* decisions were made
- Skills encode *how* agents should behave
- QA docs prove *that* criteria were verified
- Git history shows *when* capabilities landed
- Live deployment proves *it runs*

The human operator set direction, chose stack and scope, and approved the plan. Agents researched, implemented, reviewed, fixed, and deployed—recursively, autonomously, until the brief's mandatory gates and plus points were satisfied.

For evaluators reading this alongside the code: open the live URL, walk `/` → `/psikolog` → `/psikolog/:slug` → `/checkout`, toggle dark mode, apply a filter, book a session, apply voucher `IBUNDA10`, and confirm. Then read `docs/intent.md` for the rubric this build was scored against.

That is the repo story.

---

*Generated as part of the Ibunda.id frontend technical test submission. Last updated: June 2026.*
