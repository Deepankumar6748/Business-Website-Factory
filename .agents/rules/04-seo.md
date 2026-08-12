---
description: SEO integrity constraints. Apply when building pages, metadata, sitemaps, structured data, or content.
activation: model_decision
---

# Rule 04 — SEO

## Non-negotiable constraints

These are hard failures. None may exist on a production site.

- No accidental `noindex` on pages intended to be indexed.
- Every indexable page must have a valid, non-empty `<title>`.
- Canonical URL must be correct and intentional on every page.
- `robots.txt` must be correct and intentional.
- Sitemap must be correct and present where applicable.
- Critical JSON-LD structured data must validate against schema.org and Google guidelines.
- `hreflang` relationships must be correct and bidirectional when multilingual content is implemented.
- Important pages must not be orphaned (no internal links pointing to them).

## Business fact integrity

- Business facts must come from verified client sources.
- Never fabricate: awards, certifications, locations, reviews, client logos, business history, or performance claims.
- AI may assist drafting but cannot invent business facts. All fabrication is a hard failure.

## Architecture constraints

- SEO is a first-class engineering concern, not a final checklist.
- Important business meaning must exist in HTML and accessible content.
- Canvas, WebGL, and WebGPU content does not replace semantic SEO content.
- Structured data must represent real, visible, truthful page content.

## What not to do

- Do not emit structured data for quantity. Emit only what is accurate and supported by page content.
- Do not self-serve review schema (AggregateRating) without a verified compliant review source.
- Do not treat a single SEO score as complete validation — report by category.
- Do not enforce simplistic title/description character-count myths.
- Do not claim ranking guarantees. Technical SEO enables eligibility; it does not guarantee ranking.

## Multilingual

- Use stable, language-specific URLs (e.g., `/en/`, `/ta/`).
- Use `hreflang`. Do not use IP-based language switching.
- Tamil/English/Tanglish content requires distinct keyword research, not literal translation.

## Detailed SEO methodology

Belongs in the SEO Skill (Phase 16.2B+).
