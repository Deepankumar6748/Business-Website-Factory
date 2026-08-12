---
purpose: Guidelines for choosing page rendering modes and client-side hydration directives.
use_when:
  - Designing a page rendering layout
  - Configuring dynamic elements in Astro
related_rules:
  - 03-performance.md
  - 00-project-contract.md
---

# Rendering and Hydration

## Static First Rendering

- **Default Page Strategy**: Static Site Generation (SSG). Compile to flat HTML/CSS at build time.
- **SSG Advantages**: Instant LCP, near-zero INP, highly portable to CDN.
- **Hybrid SSR**: Use Server-Side Rendering (SSR) only when dynamic, user-personalized data is required per request (e.g., authenticated portal, real-time query interface). Do not SSR static landing pages.

## Hydration Directives

When client-side JavaScript is required, isolate it within an Astro Island and apply the least-aggressive hydration directive:

| Directive | Description | Use case |
|---|---|---|
| No directive (Static) | Renders as pure HTML, zero client JS. | Layouts, static text, static graphics. |
| `client:load` | Hydrates immediately on page load. | Top-of-page interactive nav menu, hero interactive forms. |
| `client:idle` | Hydrates once main thread is free. | Search inputs, lower-priority interactive widgets. |
| `client:visible` | Hydrates when entering the viewport. | Below-fold maps, interactive comments, heavy widgets. |
| `client:only` | Skips server render. Client-only hydration. | Components requiring browser API globals (e.g., `window`, `document`, canvas contexts). |

## Performance impact

Every hydrated island contributes to the client bundle size. Run bundle auditing via `npm run build` to monitor runtime weight.

## Related resources

- `01-architecture-decision-framework.md` — technology escalation
- `03-component-boundaries.md` — structural components
