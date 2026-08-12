---
purpose: Variables injection rules for build and platform settings.
use_when:
  - Configuring secrets in hosting dashboards
related_rules:
  - 05-security.md
---

# Environment Configuration

## Injecting Variables

Ensure configurations are environment-isolated:

- **Build Variables**: Inject API keys and endpoints into environment settings inside Cloudflare Pages or Netlify dashboard.
- **No file commits**: Check that no `.env.production` or configuration keys are written to the repository.
- **Local Dev Mocking**: Maintain a gitignored `.env.example` to guide local configurations.
