# Project Discovery Skill

## Purpose

Turn an unfamiliar business or project request into a verified project brief and structured discovery model before any implementation begins. This Skill ensures the factory never builds on invented or unverified business facts.

## Use When

- Starting a new client website project
- Onboarding a business client
- Researching a business prior to content or architecture decisions
- Gathering requirements, goals, audience profiles, and conversion actions
- Identifying missing or unverifiable business facts that block implementation
- Determining whether discovered information is verified, assumed, or unknown

## Responsibilities

- Business identity: legal name, trading names, brand voice, founding context
- Business goals: primary conversion goals, secondary goals, success criteria
- Audience: who the business serves, demographics, search behavior, language
- Services and products: what is offered, pricing structure where relevant
- Locations and service areas: physical address, geo-service coverage, hours
- Differentiators: what makes this business distinct from competitors
- Trust signals: real reviews, certifications, memberships, accreditations
- Conversion goals: calls to action, lead capture, phone, WhatsApp, forms
- Content inventory: existing content, assets, pages, social presence
- Asset inventory: logos, images, videos, brand guidelines
- Competitor and search landscape: what exists in the local search market
- Verification status: distinguishing verified / unverified / assumption / missing
- Open questions: facts that cannot proceed without client input
- Project constraints: timelines, budget signals, technical constraints

## Core Principles

Never invent business facts. Every fact must be labelled as one of:
- **Verified** — confirmed from a reliable primary source
- **Unverified** — present but not yet confirmed
- **Assumption** — inferred, requires validation
- **Missing** — unknown, blocks specific downstream work

Discovery is the foundation. Errors here propagate through SEO, content, and structured data.

## Inputs

- Client brief, conversation, or intake form
- Existing website (if any)
- Google Business Profile (if any)
- Social profiles, directories, review platforms
- Any provided brand assets, content, or documents

## Outputs

- Structured project brief document
- Business entity model (name, address, phone, hours, geo, social)
- Verified and unverified fact register
- List of open questions requiring client clarification
- Discovery model consumable by Architecture, SEO, UI, Content, and Analytics Skills

## Validation

- All implementation-blocking facts are sourced or explicitly flagged as missing
- No fabricated facts exist in the discovery output
- Open questions are clearly listed for human/client review

## Resources

- [01-discovery-process.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/project-discovery/resources/01-discovery-process.md) — Step-by-step sequence for client discovery.
- [02-business-fact-verification.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/project-discovery/resources/02-business-fact-verification.md) — Fact verification rules and constraints.
- [03-business-entity-model.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/project-discovery/resources/03-business-entity-model.md) — Fields and schemas for business entities.
- [04-audience-and-intent.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/project-discovery/resources/04-audience-and-intent.md) — Profiling guidelines and language considerations.
- [05-content-and-asset-inventory.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/project-discovery/resources/05-content-and-asset-inventory.md) — Cataloging and auditing client assets.
- [06-competitor-and-search-landscape.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/project-discovery/resources/06-competitor-and-search-landscape.md) — Identifying competitors and target search patterns.
- [07-discovery-output-template.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/project-discovery/resources/07-discovery-output-template.md) — Brief template output structure.
- [08-content-model-schema.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/project-discovery/resources/08-content-model-schema.md) — Content Layer collections architecture and schema specifications.


## Boundaries

- Does not design UI or visual systems
- Does not write final SEO metadata (consumes discovery data; SEO Skill implements)
- Does not implement graphics, analytics, or deployment
- Does not proceed with implementation until critical facts are verified or explicitly flagged
