import type { GraphicMetadata } from './types';

/**
 * Graphics Registry — Phase 16.7
 * Centralized catalog defining metadata, identity, performance classes,
 * and fallback information for reusable 3D graphic definitions.
 */
export const GRAPHICS_REGISTRY: Record<string, GraphicMetadata> = {
  'hero-abstract-mesh': {
    id: 'hero-abstract-mesh',
    name: 'Hero Abstract 3D Geometric Mesh',
    performanceClass: 'medium',
    fallbackSrc:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='337' viewBox='0 0 600 337'%3E%3Crect width='600' height='337' fill='%231e293b'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2394a3b8' font-family='sans-serif' font-size='18'%3EGraphics Engine — Phase 16.7 Reference Scene%3C/text%3E%3C/svg%3E",
    fallbackAlt: 'Abstract 3D geometric mesh representation',
    aspectRatio: '16/9',
  },
};

/**
 * Helper to retrieve graphic metadata safely from registry
 */
export function getGraphicMetadata(id: string): GraphicMetadata | undefined {
  return GRAPHICS_REGISTRY[id];
}
