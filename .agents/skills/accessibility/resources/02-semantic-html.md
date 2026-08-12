---
purpose: Selection of HTML5 semantic elements over generic structural containers.
use_when:
  - Writing markup inside Astro components
  - Refactoring nested div containers
related_rules:
  - 02-accessibility.md
  - 01-code-quality.md
---

# Semantic HTML

## Semantic Overrides

Always prefer native HTML5 elements over generic styled `<div>` containers.

- **Buttons**: Use `<button>` for actions that trigger script logic or overlay states. Use `<a>` only for link destinations.
- **Headings**: Ensure one `<h1>` per page. Heading tags (`<h2>` to `<h6>`) must designate section hierarchies, not visual sizing preferences.
- **List items**: Use `<ul>` / `<ol>` and `<li>` lists for nav links, features grids, and bullet lists.

## Avoid ARIA Abuse

Native elements contain built-in accessibility rules. Do not use `<div onclick="..." role="button">` when `<button>` is available.
