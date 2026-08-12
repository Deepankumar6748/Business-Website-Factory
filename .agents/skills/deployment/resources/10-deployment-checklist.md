---
purpose: Pre-commit checklists for preventing broken deployments.
use_when:
  - Verifying a release candidate before merging or deploying
related_rules:
  - 11-deployment-safety.md
---

# Deployment Checklist

## Release Verification Items

If any of these items are checked `FAIL`, the site cannot be deployed to production:

- [ ] **Typecheck Success**: TypeScript strict check passes cleanly.
- [ ] **Preview Verification**: Visual review passes on the staging URL.
- [ ] **DNS Protected**: Email and security MX/TXT records are verified unchanged.
- [ ] **Variables Set**: Environment variables are configured in the cloud host panel.
- [ ] **Rollback Target Verified**: Last stable commit hash is documented for recovery.
- [ ] **Manual sign-off**: Human developer review confirmed.
