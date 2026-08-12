---
purpose: Visual checks and validation checks for animation logic.
use_when:
  - Testing animations across browsers
  - Conducting motion audits
related_rules:
  - 09-testing.md
  - 02-accessibility.md
---

# Motion QA

## QA Checklist

Verify the following items before resolving animation tickets:

- [ ] **Hardware Acceleration**: Elements use transform and opacity for motion.
- [ ] **Reduced Motion**: Checked that toggling system prefers-reduced-motion halts or simplifies layout animations.
- [ ] **Layout Shifts**: Animation does not trigger CLS (Cumulative Layout Shift) index increases.
- [ ] **No Jitter**: Pinning scroll effects operate smoothly without layout shaking.
- [ ] **Memory Leaks**: All active listeners, timelines, and ScrollTriggers are destroyed on component unmount.
