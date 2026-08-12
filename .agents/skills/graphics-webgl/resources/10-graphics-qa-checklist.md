---
purpose: Pre-release checklists for canvas visual testing, mobile behavior, and fallback checks.
use_when:
  - Conducting QA review of WebGL components
  - Running browser checks for graphics features
related_rules:
  - 09-testing.md
  - 06-graphics-quality.md
---

# Graphics QA Checklist

## Pre-Release Check Items

Before merging any WebGL visual component, verify each check item:

- [ ] **Asset limits**: GLB file sizes are under 2MB.
- [ ] **No-WebGL fallback**: Checked that the site renders a fallback image if WebGL is disabled in the browser.
- [ ] **Mobile performance**: Scene runs smoothly without stuttering on target mobile devices.
- [ ] **Resource disposal**: Checked that navigating away from the page correctly cleans up textures and geometry from GPU memory.
- [ ] **Accessibility labels**: Canvas element has a descriptive `aria-label` and inline fallback HTML.
- [ ] **Reduced motion**: Animation stops or scales down when `prefers-reduced-motion` is active.

## Related resources

- `05-loading-and-fallbacks.md`
- `08-resource-disposal.md`
