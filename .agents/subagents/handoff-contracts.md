# Handoff Contracts

## Overview

This document defines the structured handoff contracts between specialist subagents and downstream workflows. Each handoff must include mandatory fields. Vague "looks good" handoffs are strictly prohibited.

---

## Handoff Format

Every handoff produces a structured object:

```
source:        [source subagent name]
destination:   [destination subagent or workflow]
status:        PASS | FAILED | BLOCKED | NEEDS_HUMAN_INPUT | NEEDS_HUMAN_APPROVAL | NOT_TESTED
timestamp:     [ISO 8601 UTC timestamp]
inputs:        [list of required input artifacts used]
outputs:       [list of produced output artifacts]
evidence:      [concrete trace/log/screenshot references or report paths]
unresolved:    [explicit list of open issues — must not be empty-string if issues exist]
next_action:   [clear instruction for the receiving party]
```

---

## Contract 1 — researcher → plan/build workflow

```
source:       researcher
destination:  /plan workflow
status:       [PASS | BLOCKED | NEEDS_HUMAN_INPUT]
inputs:
  - Client intake materials / brief document
  - Existing site URL, GBP link (if available)
  - .ai/PROJECT.md
outputs:
  - Verified Business Profile (03-business-entity-model.md)
  - Fact Classification Register (02-business-fact-verification.md)
  - Content & Asset Inventory (05-content-and-asset-inventory.md)
  - Audience & Search Intent Map (04-audience-and-intent.md)
  - Open Questions List for human sign-off
evidence:
  - Source URLs or document references for each VERIFIED fact
  - Classification rationale for each ASSUMPTION or UNVERIFIED item
unresolved:
  - [List of MISSING or UNVERIFIED facts requiring client clarification]
next_action:
  - Human reviews and signs off on Open Questions List
  - /plan workflow may start only after human approval
```

---

## Contract 2 — graphics-engineer → performance-specialist → qa-engineer

```
source:       graphics-engineer
destination:  performance-specialist
status:       [PASS | FAILED | BLOCKED | NEEDS_HUMAN_APPROVAL]
inputs:
  - Approved implementation plan (implementation_plan.md)
  - 3D asset GLB/GLTF files (Draco compressed)
  - graphics-webgl/SKILL.md + resources
outputs:
  - WebGL/Three.js Astro island component with fallback states
  - GPU disposal hook (onDestroy / lifecycle handler)
  - Device tier adaptation configuration
  - above-fold graphics payload size log (KB)
evidence:
  - Chrome DevTools GPU memory capture screenshot
  - Fallback rendering screenshot (no-WebGL + reduced-motion states)
  - 3D asset compressed size attestation
unresolved:
  - Any pending 3D payload that exceeds 5 MB threshold (requires human approval)
next_action:
  - performance-specialist measures LCP/CLS/INP impact
  - qa-engineer validates fallbacks across browser matrix

source:       performance-specialist
destination:  qa-engineer
status:       [PASS | FAILED | NOT_TESTED]
inputs:
  - Built dist/ artifacts
  - Chrome DevTools performance trace
  - Lighthouse lab report (if available)
outputs:
  - Core Web Vitals measurement report (LCP / INP / CLS values)
  - Initial JS bundle compressed size (KB)
  - Hydration directive audit result
  - Third-party script impact assessment
evidence:
  - DevTools trace file path or Lighthouse HTML report path
  - Bundle stats manifest
unresolved:
  - [List any failing budgets or untested metrics]
next_action:
  - qa-engineer adds performance evidence to release QA package
```

---

## Contract 3 — seo-specialist → qa-engineer

```
source:       seo-specialist
destination:  qa-engineer
status:       [PASS | FAILED | BLOCKED]
inputs:
  - Verified business facts (03-business-entity-model.md)
  - Astro page layout templates (src/layouts/)
  - Route manifest
outputs:
  - Page title, meta description, canonical URL on every route
  - Valid JSON-LD structured data (LocalBusiness / Organization / BreadcrumbList)
  - robots.txt and sitemap.xml configuration
  - hreflang alternate tags (only if multilingual is in scope)
evidence:
  - JSON-LD validation result (schema.org Validator output or equivalent)
  - robots.txt raw content confirming sitemap pointer
  - grep output confirming no accidental noindex on production routes
unresolved:
  - [Any missing NAP data or unresolvable schema fields]
next_action:
  - qa-engineer executes SEO preflight checklist (10-seo-failure-checklist.md)
  - qa-engineer confirms no schema fabrication in release evidence
```

---

## Contract 4 — performance-specialist + seo-specialist → qa-engineer (combined)

```
source:       performance-specialist + seo-specialist
destination:  qa-engineer
status:       [PASS | FAILED | NOT_TESTED]
inputs:
  - All upstream domain evidence packages from Contracts 2 and 3
outputs:
  - Consolidated Pre-Preflight Domain Evidence Package
evidence:
  - Domain reports referenced by file path
unresolved:
  - [Unified list of unresolved issues across domains]
next_action:
  - qa-engineer executes browser matrix tests
  - qa-engineer assembles final release readiness report
```

---

## Contract 5 — qa-engineer → /preflight + /release

```
source:       qa-engineer
destination:  /preflight workflow → /release workflow
status:       [RELEASE READY | NOT RELEASE READY]
inputs:
  - dist/ build artifacts
  - All domain evidence packages (graphics, performance, SEO)
  - E2E test results
  - axe-core accessibility audit results
outputs:
  - Preflight Verification Report (10-release-qa-checklist.md)
  - Status decision: RELEASE READY or NOT RELEASE READY
  - Defect list with severity, domain, location, and recommended fix
evidence:
  - Playwright trace file paths or screenshots
  - axe-core violation count (must be 0 critical/serious)
  - Responsive screenshots (Mobile 375px, Tablet 768px, Desktop 1280px+)
  - Browser matrix pass/fail table (Chromium, Firefox, WebKit)
unresolved:
  - [Any FAILED or BLOCKED test must be listed here — must not be empty if failures exist]
next_action:
  - If RELEASE READY: hand off to /release workflow for human approval
  - If NOT RELEASE READY: route back to /build for defect remediation
```

---

## Failure Classification Table

| Classification | Meaning | Allowed to Resolve Downstream? |
|---|---|---|
| `PASS` | Gate verified with evidence | Yes |
| `FAILED` | Gate assertion failed with evidence | No — must remediate |
| `BLOCKED` | Cannot proceed — missing essential input | No — must unblock |
| `NEEDS_HUMAN_INPUT` | Clarification required from human | No — must wait |
| `NEEDS_HUMAN_APPROVAL` | High-risk operation awaiting sign-off | No — must wait |
| `NOT_TESTED` | Gate was not evaluated | Never converts to PASS |
| `NOT_APPLICABLE` | Gate out of scope for this stage | Yes — document rationale |
