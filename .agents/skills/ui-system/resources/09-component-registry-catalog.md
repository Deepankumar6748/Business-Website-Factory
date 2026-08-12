---
purpose: Foundational Astro component registry reference, taxonomy, contracts, and usage guidelines.
use_when:
  - Authoring new UI components
  - Assembling business landing page layouts
  - Reviewing component contracts and accessibility standards
related_rules:
  - 00-project-contract.md
  - 01-code-quality.md
  - 02-accessibility.md
  - 03-performance.md
---

# Component Registry Catalog

## Overview

The Business Website Factory Component Registry provides a brand-neutral, static-first, zero-runtime-JS Astro component foundation (`src/components/`). Every component maps to Phase 16.3 design tokens, enforces semantic HTML, and guarantees WCAG 2.2 AA accessibility defaults.

---

## Directory Taxonomy

```
src/components/
├── primitives/     # Layout rhythm (Container, Section, Stack, Grid, Divider)
├── typography/     # Text hierarchy (Heading, Text, Eyebrow)
├── actions/        # Interactive controls (Button, Link)
├── surfaces/       # Visual containers (Card, Badge)
├── navigation/     # Accessibility & path navigation (SkipLink, Breadcrumb)
└── media/          # Responsive image/media wrapper (Media)
```

---

## Component Inventory & Contracts

### 1. Primitives

| Component | File | Element | Key Props | JS Hydration |
|---|---|---|---|---|
| `Container` | `primitives/Container.astro` | `div` / `section` | `size` (`content`, `wide`, `narrow`, `prose`, `full`), `as` | Static (0 KB) |
| `Section` | `primitives/Section.astro` | `section` / `article` | `padding` (`none`, `sm`, `md`, `lg`), `bg` (`transparent`, `background`, `surface`, `muted`), `aria-label` | Static (0 KB) |
| `Stack` | `primitives/Stack.astro` | `div` / `flex` | `gap` (`none`, `xs`, `sm`, `md`, `lg`, `xl`), `align`, `justify` | Static (0 KB) |
| `Grid` | `primitives/Grid.astro` | `div` / `grid` | `cols` (`1`, `2`, `3`, `4`, `1-2-3`, `1-2-4`, `auto-fill`), `gap` | Static (0 KB) |
| `Divider` | `primitives/Divider.astro` | `hr` | `orientation` (`horizontal`, `vertical`), `variant` (`default`, `strong`, `subtle`) | Static (0 KB) |

### 2. Typography

| Component | File | Element | Key Props | JS Hydration |
|---|---|---|---|---|
| `Heading` | `typography/Heading.astro` | `h1`–`h6` | `level` (`1`–`6`), `role` (`display`, `h1`–`h4`), `color`, `align` | Static (0 KB) |
| `Text` | `typography/Text.astro` | `p` / `span` | `role` (`body-large`, `body`, `body-small`, `caption`, `label`), `color`, `prose` | Static (0 KB) |
| `Eyebrow` | `typography/Eyebrow.astro` | `p` / `span` | `color` (`muted`, `primary`, `accent`) | Static (0 KB) |

### 3. Actions

| Component | File | Element | Key Props | JS Hydration |
|---|---|---|---|---|
| `Button` | `actions/Button.astro` | `button` | `variant` (`primary`, `secondary`, `accent`, `outline`, `ghost`, `destructive`), `size`, `disabled`, `type` | Static (0 KB) |
| `Link` | `actions/Link.astro` | `a` | `href`, `variant` (`inline`, `muted`, `primary`, `secondary`, `button-primary`, etc.), `isExternal` | Static (0 KB) |

### 4. Surfaces

| Component | File | Element | Key Props | JS Hydration |
|---|---|---|---|---|
| `Card` | `surfaces/Card.astro` | `div` / `article` | `variant` (`default`, `elevated`, `outlined`, `muted`, `interactive`), `padding`, `radius` | Static (0 KB) |
| `Badge` | `surfaces/Badge.astro` | `span` | `variant` (`default`, `primary`, `accent`, `success`, `warning`, `destructive`, `info`), `size` | Static (0 KB) |

### 5. Navigation

| Component | File | Element | Key Props | JS Hydration |
|---|---|---|---|---|
| `SkipLink` | `navigation/SkipLink.astro` | `a` | `targetId` (default: `'main-content'`), `label` | Static (0 KB) |
| `Breadcrumb` | `navigation/Breadcrumb.astro` | `nav` / `ol` | `items` (`{ label, href }[]`), `separator` | Static (0 KB) |

### 6. Media

| Component | File | Element | Key Props | JS Hydration |
|---|---|---|---|---|
| `Media` | `media/Media.astro` | `figure` / `img` | `src`, `alt`, `aspectRatio`, `radius`, `loading`, `caption` | Static (0 KB) |

---

## Architectural Rules

1. **Zero Runtime JS Default**: Every component generated in Phase 16.4 is 100% static HTML and CSS.
2. **Token Binding**: All colors, fonts, margins, paddings, shadows, and radii bind to Phase 16.3 CSS custom properties (`var(--color-...)`, `var(--space-...)`, etc.).
3. **Semantic HTML**: Buttons use `<button>`, links use `<a>`, headings use `<h1-h6>`, landmarks use `<section>/<nav>/<figure>`.
4. **TypeScript Strict**: Every component exports explicit `export interface Props`. No `any` types.
5. **Accessibility Defaults**:
   - `Focus Ring`: All interactive controls include `focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)]`.
   - `External Links`: Auto-detect `http/https` and append `target="_blank" rel="noopener noreferrer"` with screen-reader text (`(opens in new tab)`).
   - `Decorative Images`: Empty `alt=""` automatically receives `aria-hidden="true"`.
