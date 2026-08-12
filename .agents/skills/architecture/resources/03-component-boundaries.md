---
purpose: Best practices for outlining clear visual, state, and file boundaries for components.
use_when:
  - Structuring components inside src/components/
  - Splitting layout, UI, and logic components
related_rules:
  - 01-code-quality.md
  - 00-project-contract.md
---

# Component Boundaries

## Hierarchy

Ensure components are structured hierarchically to isolate responsibilities:

1. **Layouts (`src/layouts/`)**: Page structures, document header/footer, global CSS setup. No inline state.
2. **Pages (`src/pages/`)**: Route handlers, fetching data, assembling sections.
3. **Sections (`src/components/sections/`)**: Large, reusable content blocks (e.g., `Hero.astro`, `ContactForm.astro`).
4. **UI Components (`src/components/ui/`)**: Low-level interactive elements (buttons, inputs, cards).

## State Boundaries

- **Local UI State**: Kept within the interactive component itself.
- **Shared State**: Avoid global store libraries (Redux, Zustand) unless highly complex. Instead, pass state via:
  - Query parameters (URL)
  - DOM Events (CustomEvent)
  - LocalStorage / SessionStorage

## Source Ownership

Prefer authoring core UI components in-house. Do not pull in large, external UI component libraries (e.g., full Material UI, Bootstrap JS) which introduce unused CSS/JS and break design token consistency.

## Related resources

- `02-rendering-and-hydration.md` — hydration boundaries
- `07-project-structure.md` — file layout
