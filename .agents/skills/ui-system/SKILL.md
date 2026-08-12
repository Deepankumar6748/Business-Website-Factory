# UI System Skill

## Purpose

Design and implement reusable, premium interface systems that preserve business identity, accessibility, and source code ownership. This Skill governs design tokens, component architecture, visual hierarchy, and responsive layout — across all client sites built by the factory.

## Use When

- Establishing visual direction for a new client site
- Creating or extending design token systems
- Building reusable UI components (navigation, hero, CTA, forms, sections, cards)
- Evaluating component libraries or UI registries
- Implementing responsive layouts and container queries
- Reviewing visual coherence, brand consistency, or spacing/typography systems

## Responsibilities

- Design tokens: color, typography, spacing, radius, shadow, motion as CSS custom properties
- Typography: font selection, scale, weight, leading, measure
- Spacing: consistent scale, layout rhythm
- Color: OKLCH-based palette, semantic tokens, contrast compliance
- Layout: grid, flex, container queries, responsive breakpoints
- Component architecture: structure, variants, composition
- Visual hierarchy: what draws attention and in what order
- Interaction patterns: hover, focus, active, loading states
- Source-owned components: prefer authoring over opaque package dependencies
- Selective use of component registries: shadcn/ui, Aceternity UI, React Bits as curated sources — not as the design system foundation

## Core Principles

- Tailwind CSS v4 with semantic CSS custom property tokens.
- Design tokens are the single source of truth for all design values — no hardcoded colors or spacing.
- Business identity takes precedence over generic templates.
- Accessibility is built into components, not added afterwards.
- Source ownership: important components are authored and owned, not delegated to opaque libraries.

## Inputs

- Discovery brief and brand assets (logo, colors, typography guidelines)
- Business identity and audience information
- Architecture plan (component scope and island boundaries)
- Accessibility requirements from Accessibility Skill

## Outputs

- Design token system (CSS custom properties)
- Component library with documented variants
- Responsive layout system
- Typography and color decisions
- Visual direction documentation

## Validation

- Components are responsive and reflow correctly at 400% zoom
- Semantic HTML used throughout (no divs replacing headings, buttons, etc.)
- Keyboard accessible and focus-visible by default
- Color contrast meets WCAG 2.2 AA minimum
- Biome passes on all component files

## Resources

- [01-design-token-architecture.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/ui-system/resources/01-design-token-architecture.md) — Tailwind v4 configuration themes.
- [02-typography-system.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/ui-system/resources/02-typography-system.md) — Web font loading and scales rules.
- [03-color-and-semantic-tokens.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/ui-system/resources/03-color-and-semantic-tokens.md) — OKLCH mapping and theme states.
- [04-spacing-layout-and-grid.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/ui-system/resources/04-spacing-layout-and-grid.md) — Grid layout rules and incremental padding.
- [05-responsive-system.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/ui-system/resources/05-responsive-system.md) — Viewport breakpoints and container queries.
- [06-component-patterns.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/ui-system/resources/06-component-patterns.md) — TypeScript props and dynamic variants.
- [07-premium-business-ui-patterns.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/ui-system/resources/07-premium-business-ui-patterns.md) — Aesthetic styling parameters (glassmorphism).
- [08-source-ownership-and-library-policy.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/ui-system/resources/08-source-ownership-and-library-policy.md) — Code copy guidelines from registries.
- [09-component-registry-catalog.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/ui-system/resources/09-component-registry-catalog.md) — Component registry inventory, contracts, and usage guidelines.


## Boundaries

- Does not own 3D or advanced graphics engineering (Graphics Skill)
- Does not own SEO metadata or structured data (SEO Skill)
- Does not own analytics implementation (Analytics Skill)
- Coordinates with Motion Skill for animation within components
- Coordinates with Accessibility Skill for complex interactive patterns
