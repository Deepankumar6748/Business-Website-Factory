---
purpose: Guidance on cataloging, audit, and quality assessment of existing client content and creative assets.
use_when:
  - Performing discovery for a new site or redesign
  - Managing image, video, and text assets from a client
related_rules:
  - 07-content-quality.md
  - 06-graphics-quality.md
---

# Content and Asset Inventory

## Assets Cataloging

Create a catalog of all provided client assets. Categorize them using the following format:

| Asset ID | Type | Source/File | Description | Verification Status | Usage Recommendation |
|---|---|---|---|---|---|
| LOGO-01 | Vector/SVG | `client/logo.svg` | Main corporate logo | Verified | Header, footer, favicon |
| IMG-01 | Photo/JPG | `client/hero.jpg` | Main office building exterior | Verified (Real photo) | Hero background |
| VID-01 | Video/MP4 | `client/promo.mp4` | 30s company overview video | Unverified ownership | Lazy-load on About page |

## Content Audit

Audit any existing copy or site structure from the client:
1. **Factual accuracy**: Cross-check with business entity model.
2. **Readability & tone**: Match targeted audience profiles.
3. **Fictional elements**: Inspect for generic placeholder text, fabricated claims, or "lorem ipsum" remaining in production drafts.

## Image and Video Quality Gates

- Prefer source vector/SVG files for logos and icons.
- Check raster image resolutions. Ensure they can be optimized to AVIF/WebP.
- Tag large media (> 1MB) for deferred or lazy loading.

## Related resources

- `01-discovery-process.md` — overall sequence
- `03-business-entity-model.md` — business entity fields
