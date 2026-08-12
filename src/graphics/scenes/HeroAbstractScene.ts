import type * as THREE from 'three';
import { disposeThreeScene } from '../client/disposal';
import type { GraphicSceneInstance } from '../types';

/**
 * HeroAbstractScene — Phase 16.7 Reference 3D Scene Implementation
 * Renders an abstract 3D geometric mesh with smooth rotation, ambient/directional lighting,
 * viewport resize handling, pause/resume controls, and explicit GPU resource disposal.
 */
export function createHeroAbstractScene(
  container: HTMLElement,
  THREEModule: typeof THREE
): GraphicSceneInstance {
  const width = container.clientWidth || 600;
  const height = container.clientHeight || 337;

  // 1. Create Scene
  const scene = new THREEModule.Scene();

  // 2. Create Camera
  const camera = new THREEModule.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.set(0, 0, 5);

  // 3. Create WebGLRenderer (WebGL2 capability)
  const renderer = new THREEModule.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Append canvas to container
  const canvas = renderer.domElement;
  canvas.classList.add('w-full', 'h-full', 'object-cover');
  container.appendChild(canvas);

  // 4. Create Geometries & Materials
  const geometry = new THREEModule.IcosahedronGeometry(1.6, 2);
  const material = new THREEModule.MeshStandardMaterial({
    color: 0x4f46e5, // Indigo primary token match
    roughness: 0.3,
    metalness: 0.4,
    wireframe: false,
  });

  const mesh = new THREEModule.Mesh(geometry, material);
  scene.add(mesh);

  // Wireframe outer sphere overlay
  const wireframeGeometry = new THREEModule.IcosahedronGeometry(1.9, 1);
  const wireframeMaterial = new THREEModule.MeshBasicMaterial({
    color: 0xf59e0b, // Warm gold accent token match
    wireframe: true,
    transparent: true,
    opacity: 0.35,
  });
  const wireframeMesh = new THREEModule.Mesh(wireframeGeometry, wireframeMaterial);
  scene.add(wireframeMesh);

  // 5. Lighting
  const ambientLight = new THREEModule.AmbientLight(0xffffff, 0.8);
  scene.add(ambientLight);

  const dirLight = new THREEModule.DirectionalLight(0xffffff, 1.5);
  dirLight.position.set(5, 5, 5);
  scene.add(dirLight);

  // 6. Animation Loop Controls
  let animationFrameId: number | null = null;
  let isRunning = false;

  const animate = () => {
    if (!isRunning) return;

    mesh.rotation.x += 0.005;
    mesh.rotation.y += 0.008;
    wireframeMesh.rotation.x -= 0.003;
    wireframeMesh.rotation.y -= 0.004;

    renderer.render(scene, camera);
    animationFrameId = requestAnimationFrame(animate);
  };

  const start = () => {
    if (!isRunning) {
      isRunning = true;
      animate();
    }
  };

  const pause = () => {
    isRunning = false;
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  };

  const resize = (newWidth: number, newHeight: number) => {
    if (newWidth > 0 && newHeight > 0) {
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    }
  };

  const dispose = () => {
    pause();
    disposeThreeScene(scene, renderer);
  };

  return {
    canvas,
    scene,
    camera,
    renderer,
    start,
    pause,
    resize,
    dispose,
  };
}
