# UX Improvements — UI/UX Improvement Researcher output

Rational, documented enhancements layered on top of the Ibunda.id design. Each maps to a brief plus-point category. Nothing gimmicky — every change serves the booking journey.

## Global
- Dark mode toggle (persisted, no flash-of-wrong-theme via inline script). [dark mode]
- Skip-to-content link, visible focus rings, `lang="id"`. [accessibility]
- Sticky header with subtle shadow on scroll; mobile hamburger drawer with focus trap. [UX/a11y]
- `prefers-reduced-motion` respected for all animations. [accessibility/animations]
- Consistent IDR currency + date formatting helpers. [detail]

## Landing
- Animated stat counters that count up on scroll into view (reduced-motion aware). [animations]
- Service cards with hover lift + icon, keyboard focusable. [micro-interactions]
- Testimonials in an accessible carousel with prev/next + swipe. [UX]
- Clear primary CTA path: "Buat Janji Konseling" -> psychologist list. [UX thinking]

## Psychologist list
- Instant client-side filtering by day + time + free-text search (name/specialty), state synced to URL search params (shareable/bookmarkable). [state management / UX]
- Result count + active-filter chips with one-tap clear. [detail/UX]
- Skeleton loading cards during navigation; friendly empty state ("Belum ada psikolog yang cocok..."). [UX/detail]
- Sort option (rating / price). [initiative]

## Psychologist detail
- Sticky booking summary card (desktop) / sticky bottom CTA bar (mobile). [UX]
- Interactive schedule picker: pick day -> time slots grouped by Pagi/Siang/Malam; selected slot carried into checkout. [problem solving/state]
- Session-type toggle (online/offline) affecting price. [UX]
- Breadcrumbs + back to list. [navigation]

## Checkout
- Booking selection persisted (context store) so summary, schedule and price are consistent. [state management]
- Payment method as accessible radio-card group; selected state has icon + text + border (not color alone). [accessibility]
- Voucher field with inline validation + applied-discount feedback via `aria-live`. [accessibility/UX]
- Redundant-entry avoidance: psychologist + schedule auto-filled from previous step. [a11y WCAG 3.3.7]
- Success confirmation state after submit (Remix action) with booking reference. [UX]
- Mobile sticky total + "Konfirmasi & Bayar" bar. [responsive/UX]

## Performance
- Route-based code splitting (Remix default), no barrel imports, lazy-load heavy/below-fold pieces, optimized images with width/height + lazy loading, preconnect to font host. [performance]
