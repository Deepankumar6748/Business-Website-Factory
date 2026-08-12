---
purpose: Reference guide for directory structure, codebase layout, and file naming conventions.
use_when:
  - Inspecting code layout
  - Creating new files or directories
related_rules:
  - 01-code-quality.md
---

# Project Structure

## Standard Codebase Layout

```
/
├── .agents/                 # AI configuration, rules, workflows, skills
├── .ai/                     # Compressed project state tracking
├── public/                  # Static assets (favicons, manifest.json)
├── src/
│   ├── assets/              # Creative source assets (images, vectors)
│   ├── components/          # Reusable components
│   │   ├── sections/        # Section-level templates
│   │   └── ui/              # Low-level UI primitives
│   ├── layouts/             # Base layouts and shells
│   ├── pages/               # Routing directories
│   └── styles/              # Global styling (global.css)
├── tests/                   # Test automation files
├── astro.config.ts          # Core Astro configuration
├── biome.json               # Code quality settings
├── package.json             # Package configuration
└── tsconfig.json            # Strict TypeScript rules
```

## File Naming Conventions

- **Astro Components**: PascalCase (e.g., `BaseLayout.astro`, `ContactForm.astro`).
- **Styles & Scripts**: kebab-case (e.g., `global.css`, `form-handler.ts`).
- **Markdown Content**: kebab-case (e.g., `my-service-page.md`).

## Related resources

- `03-component-boundaries.md` — structuring layout vs section components
