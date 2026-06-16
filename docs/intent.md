# Intent & Evaluation Rubric — Intent Researcher output

## The real objective (decoded from the brief)
The brief explicitly states: *"The project should reflect how you think as a frontend engineer, not only how you copy a design."* So pixel-replication is necessary but not sufficient. The submission must demonstrate engineering judgment: clean architecture, reusable components, responsiveness, accessibility, and thoughtful, *rational* UX improvements on top of the Ibunda.id design.

## Scope (pages to build)
1. Landing Page (responsive, inspired by ibunda.id)
2. Psychologist Appointment
   - Psychologist List Page
   - Psychologist Detail Page
3. Checkout Page (appointment booking)

## Mandatory acceptance gates (must pass)
- [ ] Built with React + Remix (Remix v2).
- [ ] Responsive on desktop AND mobile (verified at 375px, 768px, 1280px).
- [ ] Clean, maintainable code structure.
- [ ] Proper component separation (ui / layout / sections / routes).
- [ ] Git version control with meaningful commit history.

## Required UI components (from brief)
- Psychologist cards, schedule information, pricing, profile information, CTA buttons, responsive layouts.
- Checkout: appointment summary, psychologist information, selected schedule, payment summary, payment method UI, confirmation button.

## Evaluation criteria → how we satisfy it (rubric the QA gate enforces)
| Criterion | What the reviewer checks |
| --- | --- |
| UI accuracy & slicing quality | Layout, palette (Ibunda teal/green), typography, component anatomy match the live site |
| Responsive implementation | No horizontal scroll, readable tap targets, sensible reflow at 375/768/1280 |
| Code cleanliness & architecture | Typed, no dead code, consistent naming, separation of concerns, no inline component defs |
| Reusable component patterns | Button/Card/Badge/Input used everywhere; CVA variants; no copy-paste UI |
| Attention to detail | Hover/active/focus states, loading/empty/error states, spacing rhythm, alt text |
| UX thinking | Sensible flows, clear CTAs, helpful microcopy (Indonesian) |
| Initiative in improvement | Documented, rational enhancements beyond the original |
| Problem solving approach | Loader/action data flow, state for filters + booking selection |
| Overall frontend engineering quality | Lighthouse-clean a11y/perf, builds without warnings, deploys |

## Plus points to chase (ALL targeted)
API integration, state management, animations/micro-interactions, better UX, accessibility, performance optimization, dark mode, creative-but-rational UI enhancement.

## Definition of done
All mandatory gates pass, all plus points present, QA findings resolved, deployed to a public URL, pushed to GitLab with reviewers invited.
