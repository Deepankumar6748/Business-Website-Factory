---
purpose: Rules on when to use UI registries vs. creating custom source-owned components.
use_when:
  - Planning component libraries
  - Deciding whether to adopt code templates from external registries
related_rules:
  - 01-code-quality.md
  - 05-security.md
---

# Source Ownership and Library Policy

## Policy Definition

The factory enforces a strict **Source Ownership** model. We prefer owning our codebase rather than installing opaque UI packages.

## Guidelines for Registries

You may copy and modify code from curated source registries (e.g., shadcn/ui style components, Aceternity UI, Tailwind UI components) under these conditions:

1. **Copy-paste over Install**: Copy the source component code directly into our `src/components/ui/` directory. Do not install the component as an external package.
2. **Review Code**: Read the copied code. Ensure it is strict TypeScript and conforms to our Biome linting rules.
3. **No Unused Code**: Delete any unused options, functions, or styling variations from the copied component.
4. **Theme Alignment**: Update all styling rules inside the component to reference our design tokens rather than hardcoded colors.

## Related resources

- `01-design-token-architecture.md` — token structures
