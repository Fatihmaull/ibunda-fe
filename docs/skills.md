# Skills Acquired (skills.sh) — Skill Scout output

Skills were discovered via `npx skills find <query>` and installed into `.agents/skills/`.
They serve as the standing reference for the development and QA agents.

| Skill | Source | Why it was chosen | Applied to |
| --- | --- | --- | --- |
| `vercel-react-best-practices` | `vercel-labs/agent-skills` | 70 performance rules (waterfalls, bundle size, re-render, rendering). Encodes the Web Interface Guidelines. | Performance plus-point; Code Reviewer gate |
| `tailwind-design-system` | `wshobson/agents` | Tailwind v4 CSS-first tokens, semantic color system, dark-mode `@custom-variant`, CVA component variants, native CSS animations. | Design system, dark mode, animations |
| `accessibility` | `addyosmani/web-quality-skills` | WCAG 2.2 (POUR), contrast ratios, focus-visible, target size 24px, reduced motion, form labels, live regions, skip links. | Accessibility plus-point; QA gate |
| `fixing-accessibility` | `ibelick/ui-skills` | Practical remediation patterns for common a11y defects. | QA remediation loop |
| `react-router-data-mode` | `remix-run/agent-skills` | Loader/action data-flow patterns from the Remix/React Router team (transfers directly to Remix v2 loaders/actions). | Data layer (loaders/actions) |
| `remix` | `mindrally/skills` | Remix v2 conventions: routes, loaders, actions, forms, error boundaries. | Scaffold + route architecture |

## Key directives extracted

- Tailwind v4: configure tokens with `@theme` in CSS, dark mode via `@custom-variant dark (&:where(.dark, .dark *))`, animations via `@keyframes` + `--animate-*`.
- React perf priority order: eliminate waterfalls > bundle size > server perf > re-renders. Use `Promise.all` for independent loads, direct imports (no barrels), defer third-party, lazy-load heavy components.
- A11y musts: semantic HTML first, visible `:focus-visible` rings, 4.5:1 text contrast, 24x24px min targets, `prefers-reduced-motion` support, labelled inputs, `aria-live` for dynamic updates, skip link, `lang` on `<html>`.
- Remix data flow: read in `loader`, mutate in `action`, use `useNavigation`/`useFetcher` for pending UI, validate inputs.
