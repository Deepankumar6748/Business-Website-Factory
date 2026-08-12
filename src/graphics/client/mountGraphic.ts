import type { GraphicSceneInstance } from '../types';

/**
 * Client-Side Graphics Mounting & Lifecycle Controller — Phase 16.6 / 16.7
 *
 * Lifecycle Rules:
 *   1. Check WebGL 2 support + prefers-reduced-motion setting. If invalid, retain static fallback.
 *   2. Observe viewport entry with IntersectionObserver.
 *   3. Enter viewport -> Dynamic import('three') & scene instantiation.
 *   4. Visible -> render loop runs (sceneInstance.start()).
 *   5. Leave viewport -> render loop pauses (sceneInstance.pause()).
 *   6. Component teardown -> GPU resources disposed (sceneInstance.dispose()).
 */

// Global registry of active scene instances bound to DOM elements
const activeScenes = new WeakMap<HTMLElement, GraphicSceneInstance>();

/** Check WebGL 2 context support safely */
function isWebGL2Supported(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    return !!(window.WebGL2RenderingContext && testCanvas.getContext('webgl2'));
  } catch {
    return false;
  }
}

/** Check user prefers-reduced-motion media query */
function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Load reference scene deterministically based on graphic ID */
async function loadSceneFactory(graphicId: string) {
  switch (graphicId) {
    case 'hero-abstract-mesh': {
      const module = await import('../scenes/HeroAbstractScene');
      return module.createHeroAbstractScene;
    }
    default:
      return null;
  }
}

/** Initialize graphics observation across all GraphicBoundary elements on page */
export function initGraphicOnViewport(): void {
  // 1. Guard checks: Require WebGL2 & reduced motion false
  if (!isWebGL2Supported() || prefersReducedMotion()) {
    // Retain static fallbacks intact
    return;
  }

  const boundaries = document.querySelectorAll<HTMLElement>('.graphic-boundary[data-graphic-id]');
  if (boundaries.length === 0) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const boundary = entry.target as HTMLElement;
        const graphicId = boundary.getAttribute('data-graphic-id');
        if (!graphicId) continue;

        if (entry.isIntersecting) {
          // Element entered viewport
          const existingInstance = activeScenes.get(boundary);
          if (existingInstance) {
            // Resume rendering loop
            existingInstance.start();
          } else {
            // Asynchronously bootstrap graphics engine
            bootstrapGraphic(boundary, graphicId);
          }
        } else {
          // Element left viewport -> Pause render loop (do NOT destroy)
          const existingInstance = activeScenes.get(boundary);
          if (existingInstance) {
            existingInstance.pause();
          }
        }
      }
    },
    { rootMargin: '100px 0px', threshold: 0.1 }
  );

  for (const boundary of boundaries) {
    observer.observe(boundary);
  }
}

/** Asynchronously import Three.js, instantiate scene, and mount canvas */
async function bootstrapGraphic(boundary: HTMLElement, graphicId: string): Promise<void> {
  const canvasContainer = boundary.querySelector<HTMLElement>('[data-graphic-canvas]');
  if (!canvasContainer) return;

  try {
    const factory = await loadSceneFactory(graphicId);
    if (!factory) return;

    // Dynamically import Three.js library
    const THREEModule = await import('three');

    // Instantiate Three.js scene
    const instance = factory(canvasContainer, THREEModule);
    activeScenes.set(boundary, instance);

    // Show canvas container & start render loop
    canvasContainer.classList.remove('hidden');
    instance.start();

    // Listen for element removal to trigger teardown disposal
    const mutationObserver = new MutationObserver(() => {
      if (!document.body.contains(boundary)) {
        instance.dispose();
        activeScenes.delete(boundary);
        mutationObserver.disconnect();
      }
    });
    if (boundary.parentNode) {
      mutationObserver.observe(boundary.parentNode, { childList: true });
    }

    // Listen for viewport resize
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        instance.resize(width, height);
      }
    });
    resizeObserver.observe(boundary);
  } catch (error) {
    // If dynamic load fails, retain static fallback silently
    console.warn(`[GraphicsEngine] Failed to load 3D graphic "${graphicId}":`, error);
  }
}
