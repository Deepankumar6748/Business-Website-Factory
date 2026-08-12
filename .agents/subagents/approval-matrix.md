# Human Approval Matrix

## Overview

This matrix defines the mandatory human approval boundaries for the Master Business Website Factory. Subagents and automated workflows may perform preparation, validation, and analysis autonomously, but must **STOP** and request explicit human approval before crossing these operational thresholds.

---

## Trigger & Approval Definitions

| Trigger | Risk Level | Required Approval | Allowed Autonomous Action Before Approval |
|---|---|---|---|
| **New npm dependency** | High | Human Developer | Research package footprint, check `npm audit`, evaluate native Web API alternatives. |
| **Framework change** | Critical | Human Architect | Document requirement conflict, present alternative SSG/island options. |
| **Rendering strategy change** (e.g. SSG → SSR) | High | Human Architect | Analyze server resource impact, evaluate static generation alternatives. |
| **Three.js / GSAP introduction** | High | Human Lead | Evaluate 2D static alternatives, verify asset compression strategy. |
| **>5 MB graphics payload** | High | Human Lead | Compress assets using Draco/KTX2, generate optimization diagnostic report. |
| **Git history rewrite / reset** | Critical | Human Lead | Local commit creation, clean branch status checks. |
| **Git force push (`git push --force`)** | Critical | Human Lead | Standard feature branch commits, status inspection. |
| **Production deployment** | Critical | Human Release Lead | Build compilation (`dist/`), preview URL staging, preflight verification checks. |
| **DNS modification** (A, CNAME, MX) | Critical | Domain Owner | Draft DNS update record plan, verify existing MX/SPF/DKIM mail records. |
| **Production env secret changes** | High | Human Release Lead | Validate local env variables format, generate `.env.example` mock templates. |
| **Security policy relaxation** (e.g. CSP `unsafe-inline`) | Critical | Human Security Lead | Audit script dependencies, attempt nonce/hash policy resolution. |
| **New external MCP integration** | High | Human Developer | Review MCP capability scope, verify least-privilege boundary compliance. |
| **Expanded MCP permissions** | High | Human Developer | Document tool permission justification, test read-only scope boundaries. |

---

## Approval Protocol

1. **Trigger Detected**: Subagent identifies an action requiring human sign-off.
2. **Execution Halt**: Subagent sets task status to `NEEDS_HUMAN_APPROVAL` and halts execution.
3. **Artifact Presentation**: Subagent generates an evidence artifact outlining the request context, risk rating, proposed action, and alternative choices.
4. **Human Decision**: Human reviewer approves, modifies, or rejects the proposal.
5. **Resume / Abort**: Subagent proceeds only upon receiving explicit approval; otherwise, it reverts to the last stable state.
