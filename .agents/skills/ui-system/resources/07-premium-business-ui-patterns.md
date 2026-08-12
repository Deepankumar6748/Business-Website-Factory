---
purpose: Guidelines for premium landing pages, visual design rules, and avoiding templates.
use_when:
  - Designing visual themes and layouts for business sites
  - Reviewing the visual aesthetics of a landing page
related_rules:
  - 00-project-contract.md
  - 06-graphics-quality.md
---

# Premium Business UI Patterns

## Premium Styling Techniques

To differentiate the factory's output from cheap, template-like websites, apply these visual aesthetics:

- **Glassmorphism**: Subtle glass overlay effect for sticky navigation and headers:
  `backdrop-blur-md bg-white/70 dark:bg-black/70 border border-white/10`
- **Gradients**: Use smooth color transitions for call-out titles. Ensure gradient colors maintain strong contrast against background.
- **Whitespace**: Provide ample whitespace to allow key copy and visuals to breathe. Do not cram elements together.
- **Transitions**: Apply soft, subtle transitions on hover and active states (duration 150-250ms).

## Visual Distinction

- Avoid pure black `#000000` or pure white `#ffffff` as the sole canvas colors. Use high-end slate, gray, or neutral shades with subtle OKLCH chroma to match the brand identity.
- Apply custom iconography: avoid generic clip-art style graphics.

## Related resources

- `03-color-and-semantic-tokens.md` — OKLCH mapping
