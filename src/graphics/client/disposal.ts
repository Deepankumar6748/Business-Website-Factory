import type * as THREE from 'three';

/**
 * Targeted Three.js GPU Resource Disposal Utility — Phase 16.7
 * Cleans up geometries, materials, textures, renderers, and canvas elements
 * upon component unmount to prevent GPU memory leaks.
 */

export function disposeThreeScene(scene: THREE.Scene, renderer: THREE.WebGLRenderer): void {
  // Traverse scene graph and dispose geometries & materials
  scene.traverse((object) => {
    if ((object as THREE.Mesh).isMesh) {
      const mesh = object as THREE.Mesh;

      // Dispose geometry
      if (mesh.geometry) {
        mesh.geometry.dispose();
      }

      // Dispose materials & textures
      if (mesh.material) {
        if (Array.isArray(mesh.material)) {
          for (const mat of mesh.material) {
            disposeMaterial(mat);
          }
        } else {
          disposeMaterial(mesh.material);
        }
      }
    }
  });

  // Clear scene children
  scene.clear();

  // Force renderer disposal and WebGL context release
  renderer.dispose();
  renderer.forceContextLoss();

  if (renderer.domElement?.parentNode) {
    renderer.domElement.parentNode.removeChild(renderer.domElement);
  }
}

function disposeMaterial(material: THREE.Material): void {
  // Check for texture maps on material
  const mat = material as unknown as Record<string, unknown>;
  for (const key of Object.keys(mat)) {
    const value = mat[key];
    if (
      value &&
      typeof value === 'object' &&
      'dispose' in value &&
      typeof (value as { dispose: () => void }).dispose === 'function'
    ) {
      (value as { dispose: () => void }).dispose();
    }
  }
  material.dispose();
}
