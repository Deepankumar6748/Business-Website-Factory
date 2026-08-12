---
purpose: Instant recovery strategies and deployment rollbacks.
use_when:
  - Diagnosing post-release production failures
related_rules:
  - 11-deployment-safety.md
---

# Rollback and Recovery

## Recovery Strategy

1. **Instant Rollback**: The deployment platform must support instant rollback to a prior working build version (e.g. via Cloudflare rollbacks or Git revert).
2. **Deploy Revert**: If a bug is caught on production, re-deploy the last known stable commit.
3. **Rollback Verification**: Run smoke tests immediately on the rolled-back target to confirm stability.
4. **Offline Mode**: Maintain a static error display fallback page.
