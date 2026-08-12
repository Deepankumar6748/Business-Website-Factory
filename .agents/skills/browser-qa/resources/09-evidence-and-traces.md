---
purpose: Collecting failure details, screenshots, and system trace files.
use_when:
  - Investigating test failures in CI
related_rules:
  - 09-testing.md
---

# Evidence and Traces

## Debugging Failures

When tests fail, collect the following artifacts to diagnose the root cause:

1. **Trace Files**: Open traces inside the Playwright Trace Viewer (`npx playwright show-trace path/to/trace.zip`). This allows stepping through DOM states.
2. **Screenshot Capture**: Check screenshots captured at the exact moment of failure.
3. **Console Logs**: Review browser console logs to check for JavaScript exceptions or resource load errors.
4. **Network Traces**: Audit network request statuses (e.g., check for failing API requests).
