---
description: WCAG 2.2 AA accessibility baseline. Apply when building or reviewing UI, components, or graphics.
activation: model_decision
---

# Rule 02 — Accessibility

## Baseline

WCAG 2.2 Level AA is the minimum target for every generated site. Accessibility is not final polish — it is an architectural constraint.

## Semantic HTML first

- Use semantic HTML elements before reaching for ARIA.
- Apply ARIA only when semantics cannot be expressed in HTML alone.
- Every critical interaction must be keyboard accessible.

## Focus and interaction

- Focus must remain visible at all times.
- Sticky or fixed UI must not completely obscure keyboard focus.
- Logical focus order must be preserved.
- Provide accessible names for all controls.
- Label all form inputs explicitly.

## Visual

- Maintain sufficient color contrast (AA minimum).
- Respect `prefers-reduced-motion` in all animations and transitions.
- Do not rely solely on color to convey meaning.

## Graphics accessibility

- Advanced 3D/canvas/WebGL/WebGPU components are visual enhancements, never the sole source of critical information.
- Every graphics component must have an accessible fallback.
- Decorative graphics must be correctly treated as decorative (`alt=""`, `aria-hidden="true"`).
- Meaningful images require meaningful, descriptive alt text.

## Responsive

- All components must reflow correctly at 400% zoom (WCAG 1.4.10 Reflow).
- Provide alternate controls for complex gestures.

## Validation

- Automated accessibility checks are necessary but not sufficient.
- Manual keyboard and focus review is required for interactive components.
- Detailed accessibility methodology belongs in the Accessibility Skill (Phase 16.2B+).
