---
purpose: Performance targets (draw calls, triangles) and profiling metrics.
use_when:
  - Profiling canvas frame rate (FPS)
  - Auditing scene memory limits
related_rules:
  - 06-graphics-quality.md
  - 03-performance.md
---

# Performance and GPU Measurement

## Target Guidelines

During development, monitor GPU performance using browser developer tools. Ensure metrics stay within these targets:

| Metric | Target Limit | Critical Warning |
|---|---|---|
| Frame Rate (FPS) | Stable 60 FPS | < 30 FPS |
| Draw Calls | ≤ 50 per frame | > 100 per frame |
| Triangle Count | ≤ 100,000 | > 250,000 |
| GPU Texture Memory | ≤ 50 MB | > 100 MB |

## Profiling Workflow

1. Use Three.js `renderer.info` logs to check active draw calls and textures.
2. Monitor memory allocations in Chrome DevTools to catch leaks.
3. Test inside low-tier environments using CPU throttling.
