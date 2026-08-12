# Factory Workflows Architecture

## Overview

Workflows form the repeatable orchestration layer for the Master Business Website Factory. While Rules establish persistent constraints and Skills/Resources provide specialist knowledge, Workflows define the step-by-step procedure for executing development lifecycle stages.

```
Rules (Constraints)
   ↓
Skills (Specialist Know-How)
   ↓
Resources (Progressive Knowledge)
   ↓
Workflows (Repeatable Orchestration)
   ↓
Deterministic Execution
```

---

## Workflow Index

The factory provides six standardized workflow commands:

| Workflow | File | Purpose | Primary Skill |
|---|---|---|---|
| `/discover` | [`01-discover.md`](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/workflows/01-discover.md) | Turn client request into verified discovery package | `project-discovery` |
| `/plan` | [`02-plan.md`](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/workflows/02-plan.md) | Convert discovery into technical implementation plan | `architecture` |
| `/build` | [`03-build.md`](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/workflows/03-build.md) | Construct website in validated increments | `astro-web` |
| `/audit` | [`04-audit.md`](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/workflows/04-audit.md) | Multi-domain quality review against Rules and targets | `code-review` |
| `/preflight` | [`05-preflight.md`](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/workflows/05-preflight.md) | Technical release readiness gate verification | `browser-qa` |
| `/release` | [`06-release.md`](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/workflows/06-release.md) | Preview staging, human approval, and production release | `deployment` |

---

## Lifecycle & Dependency Graph

```
/discover
   ↓
/plan
   ↓
/build
   ↓ ─── (Remediation loop) ───┐
/audit ◄────────────────────────┘
   ↓
/preflight ─── (Fix loop) ───┐
   │ ◄───────────────────────┘
   ↓ (RELEASE READY)
/release
```

### Controlled Execution Loops
- **Audit Loop**: `/audit` → findings → `/build` → `/audit`
- **Preflight Fix Loop**: `/preflight` → gate failure → `/build` → `/audit` → `/preflight`

*Uncontrolled or circular automated loops are strictly prohibited.*

---

## Workflow State Contract

Each workflow defines explicit inputs and outputs:

| Workflow | Consumes | Produces |
|---|---|---|
| `/discover` | Client input, intake materials, existing site data | Verified Discovery Package |
| `/plan` | Verified Discovery Package, research tracker | Technical Implementation Plan (`implementation_plan.md`) |
| `/build` | Approved Implementation Plan, design tokens | Implemented codebase & static build (`dist/`) |
| `/audit` | Implemented codebase & build output | Categorized Multi-Domain Audit Report |
| `/preflight` | Implemented codebase, clean audit report | `RELEASE READY` decision with evidence |
| `/release` | `RELEASE READY` preflight decision, human approval | Production release & post-release evidence |

---

## Failure Model

Workflows use standardized failure states:

- `BLOCKED`: Missing essential input or dependency preventing progress.
- `FAILED`: Compilation, linting, or gate assertion failed.
- `NEEDS_HUMAN_INPUT`: Clarification required for unverified business facts.
- `NEEDS_HUMAN_APPROVAL`: Architectural change or release approval required.
- `NOT_TESTED`: Gate not evaluated. Must NOT be converted to `PASS`.
- `NOT_APPLICABLE`: Gate out of scope for the current stage.

*Workflows must NEVER convert `FAILED` → `PASS` or `NOT_TESTED` → `PASS`.*

---

## Human-in-the-Loop Model

Human approval gates are strictly enforced by factory Rules:

1. **Major Architecture Changes**: Framework additions, hydration changes.
2. **New Dependencies**: Adding third-party npm packages.
3. **Graphics Complexity**: Payload >5 MB or custom WebGL features.
4. **Destructive Git Operations**: History rewrites, resets, force pushes.
5. **Production Deployments**: Pushing build output to live CDN.
6. **DNS Operations**: Modifying domain records or CNAME entries.

---

## Progressive Resource Loading Strategy

Workflows load context progressively to minimize context window usage:
- `/discover` loads `project-discovery` resources.
- `/plan` loads `architecture`, `ui-system`, `seo`, `accessibility`, `performance` resources.
- `/build` loads resources relevant to the active construction task.
- `/audit` loads domain-specific audit checklist resources.
- `/preflight` loads release checklist resources.
- `/release` loads `deployment` and `security` resources.
