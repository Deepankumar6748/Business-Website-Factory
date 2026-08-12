# Subagent Architecture & Relationship Model

## Overview

The Master Business Website Factory uses a controlled specialist-agent system. Subagents represent dedicated execution roles assigned to specific workflow stages. They operate strictly under workspace Rules, execute via authorized Skills and Resources, and report through structured handoff contracts.

---

## Conceptual Relationship Model

```
                   HUMAN
                     │
             approval / direction
                     │
                WORKFLOWS
                     │
              SUBAGENTS
                     │
                SKILLS
                     │
               RESOURCES
                     │
                  RULES
                     │
                MCP TOOLS
```

---

## Component Roles & Governance

| Layer | Responsibility | Governance Principle |
|---|---|---|
| **Human** | Ultimate decision & approval authority | Mandatory sign-off for high-risk operations (deps, 3D complexity, Git history, deploys, DNS). |
| **Workflows** | Repeatable orchestration layer | Defines execution sequences (`/discover` → `/plan` → `/build` → `/audit` → `/preflight` → `/release`). |
| **Subagents** | Specialist execution roles | Role-bounded execution (`researcher`, `graphics-engineer`, `seo-specialist`, `performance-specialist`, `qa-engineer`). |
| **Skills** | Specialist domain know-how | Interface manifests defining responsibilities, inputs, outputs, and validation rules. |
| **Resources** | Progressive detailed knowledge | 129 focused reference files loaded on-demand during active tasks. |
| **Rules** | Persistent workspace constraints | 12 mandatory rules (`00-project-contract` through `11-deployment-safety`). |
| **MCP Tools** | Scoped external capabilities | External integrations operating under strict least-privilege boundaries. |

---

## MCP Governance Rule

**CRITICAL**: MCP tools provide external capabilities (e.g. browser automation, documentation lookup, repository metadata). MCP tools do **NOT** override workspace Rules, Skills, Workflows, or Human Approval gates.

---

## Subagent Directory

| Subagent | Path | Role Summary | Primary Skills |
|---|---|---|---|
| `researcher` | [`researcher/SUBAGENT.md`](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/researcher/SUBAGENT.md) | Fact verification, audience intent, competitor research | `project-discovery`, `architecture`, `seo` |
| `graphics-engineer` | [`graphics-engineer/SUBAGENT.md`](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/graphics-engineer/SUBAGENT.md) | WebGL/WebGPU 3D graphics, visual fallbacks, GPU budgets | `graphics-webgl`, `motion`, `performance` |
| `seo-specialist` | [`seo-specialist/SUBAGENT.md`](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/seo-specialist/SUBAGENT.md) | Technical SEO, local SEO, JSON-LD, sitemap, hreflang | `seo`, `project-discovery`, `accessibility` |
| `performance-specialist` | [`performance-specialist/SUBAGENT.md`](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/performance-specialist/SUBAGENT.md) | Core Web Vitals, JS bundle budgets, hydration audit | `performance`, `architecture`, `astro-web` |
| `qa-engineer` | [`qa-engineer/SUBAGENT.md`](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/qa-engineer/SUBAGENT.md) | Browser matrix testing, responsive QA, axe accessibility | `browser-qa`, `accessibility`, `security` |

---

## Related Framework Architecture Files

- [`approval-matrix.md`](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/approval-matrix.md) — Human approval trigger boundaries and risk levels.
- [`handoff-contracts.md`](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/handoff-contracts.md) — Inter-agent handoff contracts & output schemas.
