# Accessibility Skill

## Purpose

Implement and audit WCAG 2.2 Level AA accessibility across semantic content, keyboard interaction, responsive layout, advanced graphics, and assistive-technology compatibility. Accessibility is an architectural requirement, not a final pass.

## Use When

- Building interactive UI components (navigation, modals, dropdowns, tabs, accordions)
- Implementing or reviewing forms and form validation
- Managing keyboard focus flow and focus traps
- Reviewing or implementing graphics components for accessibility compliance
- Running automated accessibility checks with axe-core
- Performing manual keyboard and screen-reader QA
- Reviewing responsive reflow behaviour at 400% zoom
- Evaluating reduced-motion implementation across animated components

## Responsibilities

- Semantic HTML: correct element selection before ARIA
- Accessible names: every interactive element has a meaningful name
- Labels: all form controls are explicitly labelled
- Keyboard navigation: all critical interactions reachable and operable without a mouse
- Focus management: visible focus, logical order, no keyboard traps
- ARIA: applied only when HTML semantics are insufficient
- Color contrast: WCAG 2.2 AA minimum (4.5:1 for normal text, 3:1 for large text and UI components)
- Reflow: content reflows without horizontal scrolling at 400% zoom (1280px viewport → 320px logical)
- Reduced motion: `prefers-reduced-motion` respected across all animations
- Gesture alternatives: complex gestures have simple pointer or keyboard alternatives
- Graphics accessibility: every canvas/WebGL/WebGPU component has an accessible fallback; decorative graphics correctly marked
- Screen reader considerations: meaningful content order, no announcement noise
- Automated QA: axe-core integrated with Playwright

## Core Principles

- Use semantic HTML before reaching for ARIA.
- Apply ARIA only when HTML cannot express the required semantics.
- Critical business information must remain accessible outside canvas, WebGL, or WebGPU.
- Manual keyboard and focus review is required for every new interactive component — automation alone is not sufficient.
- `prefers-reduced-motion` is not optional.

## Inputs

- UI component specifications and implementations
- Graphics component implementations (for fallback review)
- Playwright test suite (for automated axe integration)
- Browser QA matrix from Browser QA Skill

## Outputs

- Accessibility implementation guidance for components and pages
- Audit report: categorised by WCAG criterion, severity, and required fix
- Keyboard interaction specification for complex components
- axe-core integration setup for Playwright

## Validation

- axe-core automated check: zero critical violations
- Manual keyboard test: all critical interactions reachable and operable
- Manual focus test: focus visible and order logical throughout
- Reflow test: no horizontal scrolling at 400% zoom
- Reduced-motion test: reduced alternatives verified

## Resources

- [01-wcag-22-aa-baseline.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/accessibility/resources/01-wcag-22-aa-baseline.md) — Level AA categories overview.
- [02-semantic-html.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/accessibility/resources/02-semantic-html.md) — Custom roles vs native elements rules.
- [03-keyboard-and-focus.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/accessibility/resources/03-keyboard-and-focus.md) — Focus ring visibility and tab indices.
- [04-forms-and-inputs.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/accessibility/resources/04-forms-and-inputs.md) — Explicit inputs label mappings.
- [05-contrast-and-visuals.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/accessibility/resources/05-contrast-and-visuals.md) — Normal and large text contrast metrics.
- [06-motion-and-reduced-motion.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/accessibility/resources/06-motion-and-reduced-motion.md) — System preferences overrides.
- [07-graphics-accessibility.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/accessibility/resources/07-graphics-accessibility.md) — Canvas descriptors screen reader setup.
- [08-aria-decision-framework.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/accessibility/resources/08-aria-decision-framework.md) — Dynamic components ARIA tags logic.
- [09-automated-and-manual-qa.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/accessibility/resources/09-automated-and-manual-qa.md) — Axe audits and manual walkthrough rules.
- [10-accessibility-release-checklist.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/accessibility/resources/10-accessibility-release-checklist.md) — Checklist.


## Boundaries

- Does not own general UI design (UI System Skill)
- Does not own general security implementation (Security Skill)
- Does not own graphics engineering (Graphics Skill) — reviews graphics fallback quality
- Provides accessibility requirements that UI, Graphics, and Motion Skills implement
