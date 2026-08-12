---
purpose: Guidelines for selecting and configuring lightweight animation libraries.
use_when:
  - Evaluating dynamic interactive state animations
  - Selecting lightweight animation alternatives
related_rules:
  - 03-performance.md
  - 05-security.md
---

# Motion Library Strategy

## Library Selection

- **Default Motion Engine**: Native CSS.
- **Dynamic spring/interactive motion**: Use lightweight packages (e.g., standard CSS-based anims or tiny hooks) rather than heavy framework runtimes.
- Avoid installing redundant libraries (e.g., mixing framer-motion, anime.js, and velocity.js in the same codebase).

## Performance Budget

Ensure that any imported animation package does not exceed our performance guidelines (JS bundle footprint limits).
- Keep initial landing page bundle size below 150 KB compressed (Rule 03).
