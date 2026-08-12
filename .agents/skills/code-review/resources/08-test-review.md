---
purpose: E2E coverage audits and validation logs reviews.
use_when:
  - Auditing testing code and evidence logs
related_rules:
  - 09-testing.md
---

# Test Review

## Testing Verification

- **Playwright Coverage**: Ensure E2E tests exist for critical customer scenarios (such as quote forms).
- **Axe Integration**: Check that automated accessibility tests are active.
- **Results Validation**: Confirm that test execution logs show actual green runs.
- **Mock states**: Ensure tests mock out unstable external network responses.
- **No auto-pass**: Reject work where assertions are disabled to bypass failures.
