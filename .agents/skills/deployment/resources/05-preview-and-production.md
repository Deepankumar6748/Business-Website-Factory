---
purpose: Setup rules for preview URLs and production gates.
use_when:
  - Deploying pull request previews
related_rules:
  - 11-deployment-safety.md
---

# Preview and Production

## Environment Split

1. **Preview (Staging)**: Automatically generated for every pull request branch. Used by developers and clients to audit visual changes.
2. **Production (Live)**: Accessible only on the primary branch.

## Release Gate Rule

- **No Auto-deploys**: Do not allow automated commits to trigger production deployments directly without manual developer/human review.
- **Preview validation**: The preview version must pass E2E tests before human approval triggers the production release.
