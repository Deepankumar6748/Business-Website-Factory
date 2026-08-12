---
purpose: Best practices for destroying renderers, geometries, materials, and textures to avoid memory leaks.
use_when:
  - Disposing canvas components on unmount
  - Cleaning up dynamic Three.js objects
related_rules:
  - 01-code-quality.md
  - 06-graphics-quality.md
---

# Resource Disposal

## Clean-up Requirements

WebGL handles rendering via GPU resources. JavaScript garbage collection does not automatically clean up GPU objects. You must explicitly dispose of Three.js objects when unmounting components:

```javascript
function disposeScene(scene, renderer) {
  scene.traverse((object) => {
    if (!object.isMesh) return;
    
    // Dispose geometry
    object.geometry.dispose();

    // Dispose materials
    if (Array.isArray(object.material)) {
      for (const material of object.material) {
        disposeMaterial(material);
      }
    } else {
      disposeMaterial(object.material);
    }
  });
  
  renderer.dispose();
}

function disposeMaterial(material) {
  material.dispose();
  for (const key of Object.keys(material)) {
    if (material[key] && typeof material[key].dispose === 'function') {
      material[key].dispose();
    }
  }
}
```

## Validation

Verify that GPU memory usage decreases to baseline after navigating away from a 3D route.
