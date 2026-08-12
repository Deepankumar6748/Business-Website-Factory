# Astro Web Skill

## Purpose

Provide specialist knowledge for implementing production business websites using Astro: pages, layouts, components, content, islands, routing, integrations, and build configuration.

## Use When

- Creating or modifying Astro pages, layouts, or components
- Configuring Astro islands and hydration directives
- Working with the Astro Content Layer or Content Collections
- Implementing View Transitions between pages
- Configuring `astro.config.ts` or Vite plugins
- Handling static asset generation, routing, and image optimization
- Troubleshooting Astro build or type errors

## Responsibilities

- Astro component architecture: frontmatter, template, scoped styles
- Layouts: base layout, page shells, shared head management
- Pages and routes: static routes, dynamic routes, parameter handling
- Content Layer: typed content, schema validation, content queries
- Island boundaries: choosing and justifying hydration directives
- Hydration directives: `client:load`, `client:idle`, `client:visible`, `client:only`
- Asset handling: `<Image>`, `<Picture>`, public assets, `src/assets`
- View Transitions: page transition API and animation coordination
- Astro configuration: `astro.config.ts`, Vite plugin integration
- `tsconfig.json` strict compliance in `.astro` files

## Core Principles

- Static HTML/CSS is the default output. Every hydration directive is an explicit, justified decision.
- Preserve semantic HTML. Astro components must not emit meaningless wrapper elements.
- Keep island boundaries explicit and minimal.
- Avoid framework escalation: do not introduce React/Vue/Svelte frameworks without a concrete requirement.
- Tailwind CSS v4 is integrated via `@tailwindcss/vite` — not `@astrojs/tailwind`.

## Inputs

- Architecture plan and hydration strategy
- Design system tokens and component specifications
- Content model and typed schema definitions
- `astro.config.ts`, `tsconfig.json`, existing source

## Outputs

- Astro pages, layouts, components
- Content schema and typed collection definitions
- Build configuration updates
- Implementation guidance for island integration

## Validation

- `npm run check` — zero errors and zero warnings
- `npm run build` — clean static build
- No unintended client JavaScript shipped for static components
- View Transitions verified in target browsers when implemented

## Resources

- [01-astro-project-structure.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/astro-web/resources/01-astro-project-structure.md) — Astro file routing rules.
- [02-astro-components-and-layouts.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/astro-web/resources/02-astro-components-and-layouts.md) — Astro layouts and slot configurations.
- [03-islands-and-hydration.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/astro-web/resources/03-islands-and-hydration.md) — Islands architecture and client directives.
- [04-content-and-data.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/astro-web/resources/04-content-and-data.md) — Querying Content Collections.
- [05-assets-and-images.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/astro-web/resources/05-assets-and-images.md) — Image and Picture optimization controls.
- [06-view-transitions.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/astro-web/resources/06-view-transitions.md) — Page router transition triggers.
- [07-astro-validation.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/astro-web/resources/07-astro-validation.md) — Type checking and build compile steps.


## Boundaries

- Does not own SEO strategy (implements SEO requirements from SEO Skill)
- Does not own accessibility policy (implements accessibility requirements from Accessibility Skill)
- Does not own graphics engineering (coordinates with Graphics Skill for island integration)
- Does not own deployment (hands off build output to Deployment Skill)
