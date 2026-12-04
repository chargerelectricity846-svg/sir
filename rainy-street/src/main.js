import * as THREE from 'three';

const stage = document.querySelector('#stage');
const canvas = document.querySelector('#scene');
const status = document.querySelector('#status');
const loading = document.querySelector('#loading');

function showWebGLError(error) {
  console.error('Rainy Street could not initialize WebGL:', error);
  status.textContent = 'WEBGL UNAVAILABLE';
  loading.querySelector('.loading__eyebrow').textContent = 'RENDERER UNAVAILABLE';
  loading.querySelector('.loading__title').textContent = 'WebGL could not start.';
  loading.querySelector('.loading__hint').textContent = 'Try a browser with hardware acceleration enabled.';
  loading.classList.add('loading--error');
}

try {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(stage.clientWidth, stage.clientHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.setClearColor(0x05080d, 1);

  // Phase 01 intentionally contains no scene geometry. The near-black clear
  // color is the visual checkpoint before the Phase 02 street blockout.
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05080d);

  const camera = new THREE.PerspectiveCamera(
    55,
    stage.clientWidth / Math.max(stage.clientHeight, 1),
    0.1,
    100,
  );
  camera.position.set(0, 1.6, 8);
  camera.lookAt(0, 1.4, 0);

  const resizeObserver = new ResizeObserver(() => {
    const width = Math.max(stage.clientWidth, 1);
    const height = Math.max(stage.clientHeight, 1);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  });
  resizeObserver.observe(stage);

  renderer.setAnimationLoop(() => {
    renderer.render(scene, camera);
  });

  status.textContent = 'PHASE 01 · RENDERER READY';
  loading.classList.add('loading--ready');
} catch (error) {
  showWebGLError(error);
}
