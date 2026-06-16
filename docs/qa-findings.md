# QA Findings — App Debugger / QA gate

Tested the running app via an automated browser (interaction + screenshots + console/network) plus the Code Reviewer pass. Verified against the evaluation rubric.

## End-to-end flows — PASS
- Landing renders all sections (hero, stats, services, featured psychologists, testimonials carousel, other services, CTA, footer). No runtime errors.
- List `/psikolog`: loader filtering verified — `?period=malam` returns 5 of 6 (excludes the psychologist with no evening slots), active-filter chip + "Hapus semua" appear, count updates via `aria-live`.
- Detail: profile, license, bio, education, expertise pills, reviews render; schedule booker selects session type → day → slot, enabling the CTA.
- Booking → Checkout → Confirm: selection carried across full navigation via `BookingContext` (psychologist + schedule shown), voucher `IBUNDA10` recalculated total (Rp 190.000 → Rp 171.500), `Konfirmasi & Bayar` submitted the Remix `action` and produced the success screen with booking code (e.g. `IBD-9NW6SR`).
- Dark mode: toggles correctly, good contrast in both themes, persists across navigation.

## Issues found & resolved
| Severity | Finding | Resolution |
| --- | --- | --- |
| MINOR | React warning: `fetchPriority` prop not recognized by React 18.3 DOM (hero image). | Replaced with `loading="eager"`. Console now clean. |

## Notes (by design / acceptable)
- Animated stat counters render `0` until scrolled into view, then count up (intended; reduced-motion jumps to final value).
- Mobile sticky CTA bars (detail + checkout) reserve space via bottom padding (`pb-28`) so content clears them; primary actions remain reachable by scrolling.
- `data-cursor-ref` "extra attribute from server" warning originates from the automated test browser, not the app.

## Console/network
- No application errors or failed requests. Remaining logs are Vite HMR + React DevTools dev hint only.

## Verdict
All mandatory criteria and targeted plus points verified working. Gate: PASS.
