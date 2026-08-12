---
purpose: Post-deployment checks and routing smoke tests.
use_when:
  - Verifying production deploy success
related_rules:
  - 09-testing.md
  - 11-deployment-safety.md
---

# Release Verification

## Post-Deploy Auditing

Once the release completes, verify live operations immediately:

1. **Status Code Check**: Run basic curl request audits to check headers are correctly returned (200 OK, secure headers).
2. **Form Check**: Submit contact forms on the production URL to ensure lead events propagate correctly.
3. **Analytics Check**: Confirm GA4 tracking keys load in real-time visitors logs.
4. **Error Logs**: Audit serverless function error logs to check for runtime exceptions.
