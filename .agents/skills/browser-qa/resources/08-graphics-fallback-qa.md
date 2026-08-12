---
purpose: Verification of fallback displays when WebGL fails.
use_when:
  - Testing 3D components on old browsers
related_rules:
  - 09-testing.md
  - 06-graphics-quality.md
---

# Graphics Fallback QA

## Testing Graphics Failures

Verify that graphics layouts degrade gracefully if WebGL capabilities are disabled:

1. **Disable WebGL**: Configure the test runner to launch the browser without WebGL support (e.g. launch Chromium using the `--disable-webgl` flag).
2. **Scan Fallback**: Load page routes containing canvas elements.
3. **Verify Display**: Check that canvas blocks are hidden and fallback elements (e.g. static image wrapper, helper description text) render correctly.
