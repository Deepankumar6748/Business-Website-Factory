---
purpose: Device viewport targets and browser lists.
use_when:
  - Designing responsive browser tests
related_rules:
  - 09-testing.md
---

# Browser Matrix

## Target Browsers

Run tests across the target browser profiles to cover the customer device landscape:

- **Desktop**:
  - Chromium (Chrome, Edge)
  - WebKit (Safari)
  - Firefox
- **Mobile**:
  - Mobile Safari (iPhone viewports)
  - Mobile Chrome (Android viewports)

## Viewport Settings

| Viewport Name | Width | Height | Device Target |
|---|---|---|---|
| Mobile | 375px | 667px | iPhone SE |
| Tablet | 768px | 1024px | iPad (portrait) |
| Desktop | 1280px | 720px | Standard laptop screen |
