# /release Workflow

## Purpose

Control the structured transition from a preflight-approved website build to preview staging, human review, and production deployment.

## Invocation

Slash command: `/release` or invoked after `/preflight` returns `RELEASE READY`.

## Preconditions

- Preflight workflow `/preflight` completed with `RELEASE READY` status.
- All quality gates, build tests, and security scans passed.

## Rules

- `00-project-contract.md` (Always On)
- `01-code-quality.md` (Always On)
- `05-security.md` (Always On)
- `09-testing.md` (Always On)
- `10-git-safety.md` (Always On)
- `11-deployment-safety.md` (Always On / Domain)

## Skills

Primary:
- `deployment`
- `security`
- `browser-qa`

Supporting:
- `performance`
- `seo`
- `code-review`

## Subagents

- **`qa-engineer`** — Executes post-release production smoke tests. Validates live URLs, contact links, analytics firing, and SSL/HTTPS.
- **`seo-specialist`** — Confirms sitemap and robots.txt accessibility on the live production domain post-release.

## Resources

Progressive resource loading sequence:
1. `.agents/skills/deployment/resources/01-deployment-architecture.md`
2. `.agents/skills/deployment/resources/02-cloudflare-strategy.md`
3. `.agents/skills/deployment/resources/03-provider-portability.md`
4. `.agents/skills/deployment/resources/05-preview-and-production.md`
5. `.agents/skills/deployment/resources/07-dns-and-domain-safety.md`
6. `.agents/skills/deployment/resources/08-rollback-and-recovery.md`
7. `.agents/skills/deployment/resources/10-deployment-checklist.md`

## Inputs

- `RELEASE READY` Preflight Report from `/preflight`
- Verified production build artifact (`dist/`)
- Target deployment platform configuration (e.g. Cloudflare Pages / Workers settings)
- Explicit Human Approval

## Procedure

The release workflow is divided into five strictly separated phases:

### Phase 1: Preparation
1. Verify `RELEASE READY` preflight status.
2. Confirm target deployment platform configuration (Cloudflare Pages is default).
3. Confirm environment variables and platform secrets are set securely in the hosting vault.
4. Verify rollback target commit hash is recorded.

### Phase 2: Preview Staging
1. Deploy build output (`dist/`) to staging / preview URL.
2. Execute automated preview smoke tests.
3. Verify preview rendering and form handling on the live staging URL.

### Phase 3: Approval Gate
1. Present preview URL, preflight report, and deployment summary for human review.
2. **STOP AND WAIT**: Require explicit human approval before deploying to production or modifying DNS.

### Phase 4: Production Execution
1. Upon receiving explicit human approval, trigger production release build.
2. Deploy static assets to primary production CDN edge nodes.
3. Configure domain routes safely (preserving all existing MX/SPF/DKIM/DMARC mail records).

### Phase 5: Post-Release Verification
1. Run live production smoke tests on key routes and conversion links.
2. Confirm SSL/HTTPS certificate validity and security headers.
3. Verify analytics tracking tags operate correctly.
4. Document post-release evidence logs.

## Outputs

- Preview Staging URL & Evidence
- Human Approval Record
- Live Production Release Confirmation
- Post-Release Verification Log & Rollback Pointer

## Validation

- Deployment artifact compiled directly from validated source.
- Production deployment occurs ONLY after explicit human approval.
- DNS changes preserve all existing mail/domain security records.
- Post-release production smoke tests pass.

## Failure Handling

- If deployment fails or post-release smoke tests fail, immediately execute the rollback recovery protocol (`08-rollback-and-recovery.md`).
- Revert traffic to the documented last-known-stable deployment build.
- Mark status `FAILED` and halt execution.

## Human Approval

- **MANDATORY HUMAN GATE**: AI agents must NEVER autonomously deploy to production, modify DNS records, change production secrets, force-push branches, or delete hosting infrastructure without explicit human review and approval.

## Stop Conditions

- Production deployment is not configured in the repository (workflow stops cleanly at the Preview / Preparation boundary).
- Human approval is pending.
- Release workflow is complete and post-release verification passes.

## Handoff

`/release` → Live Production Site + Release Evidence

**Subagent handoff contract**: See [handoff-contracts.md — Contract 5](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/subagents/handoff-contracts.md).
