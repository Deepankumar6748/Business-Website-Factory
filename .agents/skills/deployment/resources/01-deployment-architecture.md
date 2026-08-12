---
purpose: Guidelines for provider-neutral builds and release layers.
use_when:
  - Designing CI/CD systems or target build tasks
related_rules:
  - 11-deployment-safety.md
  - 00-project-contract.md
---

# Deployment Architecture

## Release Architecture Overview

The factory enforces a strict pipeline to deploy built sites securely:

```
Code Commit
  ↓
GitHub Actions CI (Tests run)
  ↓
Build Preview (Deploy to test host)
  ↓
Manual / E2E Verification Sweep
  ↓
Production Gate (Human Approval)
  ↓
Deploy to Live CDN
```

- **CDN First**: Static files must be deployed directly to Edge CDN nodes.
- **Provider Neutrality**: Build scripts must compile to generic HTML/CSS outputs. Avoid lock-in to hosting providers.
