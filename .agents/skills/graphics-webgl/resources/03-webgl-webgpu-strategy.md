---
purpose: Strategy for WebGL 2 as a baseline and WebGPU as a progressive enhancement.
use_when:
  - Setting up renderer settings
  - Implementing device capability tests
related_rules:
  - 06-graphics-quality.md
---

# WebGL WebGPU Strategy

## Technology Hierarchy

1. **WebGL 2**: Our mandatory baseline for 3D visual graphics.
2. **WebGPU**: Progressive enhancement. Use only if supported by the browser. Never treat WebGPU as a hard requirement.

## Device Detection

Implement simple feature checking to decide which renderer to instantiate:

```javascript
async function getRendererClass() {
  if (navigator.gpu) {
    const adapter = await navigator.gpu.requestAdapter();
    if (adapter) {
      return 'webgpu'; // Choose WebGPURenderer (if supported by library version)
    }
  }
  return 'webgl2';
}
```

## Rationale

WebGL 2 has broad, stable support across modern mobile and desktop browsers. WebGPU is evolving and must not block page loads on older hardware.
