---
purpose: Guidelines for optimizing images, assets, and responsive image configurations.
use_when:
  - Implementing images or visual assets in Astro pages
  - Optimizing asset load performance
related_rules:
  - 03-performance.md
  - 02-accessibility.md
---

# Assets and Images

## Built-in Image Component

Astro includes a native `<Image />` component that automatically processes and optimizes images (resizing, converting to AVIF/WebP) at build time:

```astro
---
import { Image } from 'astro:assets';
import heroImage from '../assets/hero.jpg';
---

<Image 
  src={heroImage} 
  alt="Exterior shot of construction project site"
  width={800}
  height={600}
  loading="eager"
  fetchpriority="high"
/>
```

## Responsive Images

For responsive scenarios, use Astro's `<Picture />` component to generate appropriate source sets:

```astro
---
import { Picture } from 'astro:assets';
import heroImage from '../assets/hero.jpg';
---

<Picture 
  src={heroImage} 
  formats={['avif', 'webp']}
  widths={[400, 800, 1200]}
  sizes="(max-width: 800px) 100vw, 800px"
  alt="Exterior shot of construction project site"
/>
```

## Optimization Rules

- **Raster Formats**: Prefer local raw imports (JPG, PNG) and process via Astro components to output AVIF/WebP.
- **Vectors**: Keep SVGs inline or inside public/ (do not process via image component).
- **Layout Shift**: Always provide explicit `width` and `height` (or aspect-ratio rules) to prevent CLS.

## Related resources

- Performance: `05-media-and-image-performance.md` — performance budgets
