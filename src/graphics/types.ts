import type * as THREE from 'three';

/**
 * Graphics Engine Interfaces & Contracts — Phase 16.7
 */

export type GraphicPerformanceClass = 'low' | 'medium' | 'high';

export interface GraphicMetadata {
  /** Unique graphic identifier */
  id: string;
  /** Human readable graphic title */
  name: string;
  /** Performance complexity class */
  performanceClass: GraphicPerformanceClass;
  /** Default fallback image URL */
  fallbackSrc: string;
  /** Accessible fallback description */
  fallbackAlt: string;
  /** Aspect ratio token */
  aspectRatio: '16/9' | '4/3' | '1/1' | 'auto';
}

export interface GraphicSceneInstance {
  /** Scene canvas HTML element */
  canvas: HTMLCanvasElement;
  /** Three.js Scene object */
  scene: THREE.Scene;
  /** Three.js Camera object */
  camera: THREE.PerspectiveCamera | THREE.OrthographicCamera;
  /** Three.js WebGLRenderer object */
  renderer: THREE.WebGLRenderer;
  /** Start or resume animation loop */
  start: () => void;
  /** Pause animation loop (offscreen) */
  pause: () => void;
  /** Trigger resize calculation */
  resize: (width: number, height: number) => void;
  /** Complete disposal of geometries, materials, textures, and renderer */
  dispose: () => void;
}

export type SceneFactory = (
  container: HTMLElement,
  THREEModule: typeof THREE
) => GraphicSceneInstance;
