---
purpose: Guidelines for content layer, markdown, and type-safe data loading in Astro.
use_when:
  - Working with Astro Content Collections
  - Fetching external API data at build time
related_rules:
  - 07-content-quality.md
  - 01-code-quality.md
---

# Content and Data

## Astro Content Collections

Organize typed content inside `src/content/`. Enforce schema validations in `src/content/config.ts` using `zod`:

```typescript
import { defineCollection, z } from 'astro:content';

const services = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    displayOrder: z.number().default(0),
    icon: z.string().optional()
  })
});

export const collections = { services };
```

## Rendering Content

Use Astro's helper function `getCollection` inside pages to retrieve and render content at build time:

```astro
---
import { getCollection } from 'astro:content';
const allServices = await getCollection('services');
---
<div>
  {allServices.map(service => <h2>{service.data.title}</h2>)}
</div>
```

## Related resources

- Architecture: `04-content-architecture.md` — content choices
