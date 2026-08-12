---
purpose: Component lifecycle patterns, layouts, and prop definitions.
use_when:
  - Creating or refactoring standard UI components
  - Writing component prop interfaces in TypeScript
related_rules:
  - 01-code-quality.md
---

# Component Patterns

## Structure

Every UI component in the factory codebase must follow a structured layout:

1. **Astro Frontmatter**: TypeScript declarations, imports, default values.
2. **Template HTML**: Semantic markup, layout classes, slots.
3. **Scoped CSS**: Keep overrides encapsulated in `<style>` blocks if they cannot be naturally expressed in Tailwind.

## Props Naming Conventions

- Always export a clean `Props` interface.
- Use explicit prop names rather than spreading generic options.

```typescript
export interface Props {
  variant?: 'primary' | 'secondary';
  isDisabled?: boolean;
  className?: string; // Always allow passing additional layout classes
}
```

## Reusability and Variants

Ensure components support multiple variations (e.g., primary, secondary, text-only buttons) without creating distinct files. Use utility maps inside frontmatter to select variant classes based on props.
