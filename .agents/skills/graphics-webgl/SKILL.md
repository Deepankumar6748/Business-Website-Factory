# Graphics WebGL Skill

## Purpose

Engineer premium 3D and WebGL graphics experiences as progressive enhancements — without compromising business meaning, accessibility, or performance. This Skill governs Three.js scene architecture, WebGPU enhancement, GPU resource management, device adaptation, and all required fallback states.

## Use When

- Implementing Three.js scenes, shaders, or 3D models
- Evaluating WebGL vs. WebGPU capability and fallback strategy
- Building interactive canvas or advanced visual effects
- Planning GPU resource budgets and device-adaptive rendering
- Implementing graphics loading strategy and progressive activation
- Diagnosing graphics performance, memory leaks, or disposal issues
- QA of graphics across desktop/mobile/reduced-motion/no-WebGL states

## Responsibilities

- Three.js scene architecture: renderer, camera, scene graph, lighting, materials
- WebGL 2 baseline implementation
- WebGPU progressive enhancement strategy
- Shader development and management
- 3D asset loading: GLTF, Draco compression, KTX2 textures
- GPU budget management: draw calls, triangle count, texture memory
- Device adaptation: capability detection, quality tiers, mobile strategy
- Required fallbacks: no-WebGL, reduced-motion, mobile, loading, failure
- Dynamic import and progressive activation of heavy graphics bundles
- Viewport activation: activate scenes on visibility, pause when offscreen
- Resource disposal: geometries, materials, textures, renderers on unmount
- Graphics QA state matrix: desktop / mobile / no-WebGL / reduced-motion / loading / failure

## Core Principles

- Graphics are progressive enhancement. HTML content is functional without them.
- WebGL 2 is the baseline. WebGPU is an enhancement — not assumed universally available or faster.
- Every advanced graphics component has mandatory fallbacks for all required states.
- Heavy graphics bundles are dynamically imported — never in the initial page bundle.
- Measure GPU/resource cost. Do not assume — profile.

**Factory asset budgets (Rule 06 — canonical source):**
- Individual 3D asset: ≤ 2 MB compressed
- Total 3D payload > 5 MB: requires explicit human review
- Above-fold graphics: ≤ 3 MB total

## Inputs

- Architecture plan (island boundaries, hydration strategy)
- Performance budgets from Performance Skill
- Motion strategy from Motion Skill (for animation coordination)
- Accessibility requirements (fallback content, reduced-motion behaviour)
- Device/browser target matrix

## Outputs

- Three.js scene implementation and configuration
- Asset loading and compression strategy
- GPU budget measurements and recommendations
- Fallback implementation for all required states
- Graphics QA test scenarios

## Validation

- Desktop, mobile, reduced-motion, no-WebGL, loading, and failure states verified
- GPU profiling measurements documented
- Asset sizes within budget
- Resources confirmed disposed on unmount
- No graphics blocking critical content rendering

## Resources

- [01-graphics-decision-framework.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/graphics-webgl/resources/01-graphics-decision-framework.md) — 3D vs 2D static decision matrix.
- [02-threejs-scene-architecture.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/graphics-webgl/resources/02-threejs-scene-architecture.md) — Scene, camera, loop code template.
- [03-webgl-webgpu-strategy.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/graphics-webgl/resources/03-webgl-webgpu-strategy.md) — Renderer capability checks guidelines.
- [04-asset-budget-and-optimization.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/graphics-webgl/resources/04-asset-budget-and-optimization.md) — Mesh compression and budget metrics.
- [05-loading-and-fallbacks.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/graphics-webgl/resources/05-loading-and-fallbacks.md) — Loader indicators and no-WebGL fallbacks.
- [06-device-adaptation.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/graphics-webgl/resources/06-device-adaptation.md) — Quality scaling tiers by hardware.
- [07-performance-and-gpu-measurement.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/graphics-webgl/resources/07-performance-and-gpu-measurement.md) — Draw call and triangle target counters.
- [08-resource-disposal.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/graphics-webgl/resources/08-resource-disposal.md) — Destroy scripts for geometries and materials.
- [09-graphics-accessibility.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/graphics-webgl/resources/09-graphics-accessibility.md) — Screen reader text inside canvas tag.
- [10-graphics-qa-checklist.md](file:///c:/Users/SRI%20RAMAJAYAM/Documents/GitHub/Business-Website-Factory/.agents/skills/graphics-webgl/resources/10-graphics-qa-checklist.md) — Pre-release graphics audit checks.


## Boundaries

- Does not own general UI animation (Motion Skill)
- Does not own performance strategy (Graphics cost is reported to Performance Skill)
- Does not own overall SEO or accessibility policy
- Coordinates with Accessibility Skill on fallback content requirements
- Coordinates with Motion Skill on animation sequencing at scene boundaries
