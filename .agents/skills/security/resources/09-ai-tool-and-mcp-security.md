---
purpose: Scoped permissions, least privilege, and tool access boundaries.
use_when:
  - Setting up MCP capabilities or AI configuration rules
related_rules:
  - 05-security.md
  - 10-git-safety.md
---

# AI Tool and MCP Security

## Least Privilege Boundaries

- **Tooling Constraints**: AI agents must execute tasks under strict directory access limits. Filesystem commands are restricted to the active workspace.
- **MCP Permissions**: Never default to unrestricted `mcp(*)` settings. Scope tool access specifically by category (e.g. read files, write files, check status).
- **Execution limits**: AI agents must not run shell command operations containing destructive parameters (`rm -rf /`, force overrides) without human approval.
- **Verification checks**: Log agent operations for audit tracking.
