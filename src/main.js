import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { CAMERA_PRESETS, RENDER_LAYERS } from './core/layout.js';
import { createTextureBank } from './core/proceduralTextures.js';
import { createSkyBackdrop, createSkyBackdropTexture } from './core/toonPipeline.js';

import { createBaseAndWater } from './modules/baseAndWater.js';
import { createArchitecture } from './modules/architecture.js';
import { createInteriorTeaHouse } from './modules/interiorTeaHouse.js';
import { createStreetCyberAndFoliage } from './modules/streetCyberAndFoliage.js';
import { createAtmosphereAndVfx } from './modules/atmosphereAndVfx.js';

const DEFAULT_MIN_DISTANCE = 8.5;
const DEFAULT_MAX_DISTANCE = 115;

function getViewportSize() {
  return {
    width: Math.max(1, window.innerWidth || 1280),
    height: Math.max(1, window.innerHeight || 720),
  };
}

function countDomUiElements() {
  let count = 0;
  const elements = document.body ? document.body.querySelectorAll('*') : [];
  for (let i = 0; i < elements.length; i++) {
    const el = elements[i];
    const tag = el.tagName;
    if (el.id === 'app' || tag === 'CANVAS' || tag === 'SCRIPT' || tag === 'STYLE') {
      continue;
    }
    count += 1;
  }
  return count;
}

function init() {
  const container = document.getElementById('app') || document.body;
  const { width, height } = getViewportSize();

  // 1. Renderer
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.info.autoReset = false;

  container.appendChild(renderer.domElement);

  // 2. Scene & Backdrop
  const scene = new THREE.Scene();
  scene.background = createSkyBackdropTexture();

  // Radius 150 with camera far=240 supports distant narrow-FOV top_audit (y=110) cleanly
  const skyBackdrop = createSkyBackdrop({ radius: 150 });
  skyBackdrop.layers.set(RENDER_LAYERS.SOLID);
  scene.add(skyBackdrop);

  // 3. Camera & OrbitControls
  const heroPreset = CAMERA_PRESETS.hero;
  const camera = new THREE.PerspectiveCamera(heroPreset.fov ?? 35, width / height, 0.2, 240);
  camera.layers.enable(RENDER_LAYERS.SOLID);
  camera.layers.enable(RENDER_LAYERS.RAIN);
  camera.position.set(...heroPreset.position);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.minDistance = DEFAULT_MIN_DISTANCE;
  controls.maxDistance = DEFAULT_MAX_DISTANCE;
  controls.enablePan = true;
  controls.target.set(...heroPreset.target);
  controls.update();

  // 4. Procedural Textures & 5 Orthogonal Scene Modules
  const textures = createTextureBank();

  const baseAndWater = createBaseAndWater({ textures });
  const architecture = createArchitecture({ textures });
  const interiorTeaHouse = createInteriorTeaHouse({ textures });
  const streetCyberAndFoliage = createStreetCyberAndFoliage({ textures });
  const atmosphereAndVfx = createAtmosphereAndVfx({ scene, textures });

  const modules = {
    baseAndWater,
    architecture,
    interiorTeaHouse,
    streetCyberAndFoliage,
    atmosphereAndVfx,
  };

  const moduleList = [
    baseAndWater,
    architecture,
    interiorTeaHouse,
    streetCyberAndFoliage,
    atmosphereAndVfx,
  ];

  for (let i = 0; i < moduleList.length; i++) {
    scene.add(moduleList[i].group);
  }

  // 5. Post-processing Pipeline
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(width, height),
    0.42,
    0.52,
    0.82
  );
  const outputPass = new OutputPass();

  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(outputPass);

  // 6. Simulation Clock & Render Loop
  let elapsed = 0;
  let paused = false;
  let activePreset = 'hero';
  let lastPerfTime = performance.now();
  let rafId = 0;
  let needsRender = false;

  controls.addEventListener('change', () => {
    needsRender = true;
  });

  function updateModules(timeSec, deltaSec) {
    for (let i = 0; i < moduleList.length; i++) {
      moduleList[i].update(timeSec, deltaSec);
    }
  }

  function renderFrame() {
    renderer.info.reset();
    composer.render();
  }

  function handleResize() {
    const next = getViewportSize();
    camera.aspect = next.width / next.height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(next.width, next.height);
    composer.setSize(next.width, next.height);
    bloomPass.resolution.set(next.width, next.height);
    renderFrame();
  }

  window.addEventListener('resize', handleResize);

  // 7. Zero-UI Verification Hook: window.__DIORAMA__
  const tmpPos = new THREE.Vector3();
  const tmpTarget = new THREE.Vector3();

  function setCameraPreset(name) {
    const preset = CAMERA_PRESETS[name];
    if (!preset) {
      throw new Error(
        `Unknown camera preset "${name}". Available: ${Object.keys(CAMERA_PRESETS).join(', ')}`
      );
    }

    if (typeof preset.fov === 'number') {
      camera.fov = preset.fov;
      camera.updateProjectionMatrix();
    }

    tmpPos.set(...preset.position);
    tmpTarget.set(...preset.target);
    const presetDistance = tmpPos.distanceTo(tmpTarget);

    // Allow close-up verification presets without OrbitControls pushing camera back
    controls.minDistance =
      presetDistance < DEFAULT_MIN_DISTANCE
        ? Math.max(1.5, presetDistance - 0.5)
        : DEFAULT_MIN_DISTANCE;

    camera.position.copy(tmpPos);
    controls.target.copy(tmpTarget);

    const prevDamping = controls.enableDamping;
    controls.enableDamping = false;
    controls.update();
    controls.enableDamping = prevDamping;

    activePreset = name;
    renderFrame();

    return {
      name,
      position: camera.position.toArray(),
      target: controls.target.toArray(),
      fov: camera.fov,
    };
  }

  function setPaused(nextPaused) {
    paused = Boolean(nextPaused);
    if (paused) {
      needsRender = false;
    } else {
      lastPerfTime = performance.now();
      needsRender = true;
    }
    return paused;
  }

  function step(ms = 16.6667) {
    const stepSec = Math.max(0, Number(ms) || 0) / 1000;
    elapsed += stepSec;
    updateModules(elapsed, stepSec);
    controls.update();
    renderFrame();
    return elapsed;
  }

  function getDiagnostics() {
    return {
      elapsed,
      paused,
      activePreset,
      modules: {
        baseAndWater: modules.baseAndWater.diagnostics,
        architecture: modules.architecture.diagnostics,
        interiorTeaHouse: modules.interiorTeaHouse.diagnostics,
        streetCyberAndFoliage: modules.streetCyberAndFoliage.diagnostics,
        atmosphereAndVfx: modules.atmosphereAndVfx.diagnostics,
      },
      renderInfo: { ...renderer.info.render },
      memory: { ...renderer.info.memory },
      canvas: {
        width: renderer.domElement.width,
        height: renderer.domElement.height,
      },
      domUiElementCount: countDomUiElements(),
    };
  }

  window.__DIORAMA__ = {
    setCameraPreset,
    setPaused,
    step,
    getDiagnostics,
  };

  // Initial pose and first frame
  updateModules(0, 0);
  renderFrame();

  function animate(now) {
    rafId = window.requestAnimationFrame(animate);
    const rawDelta = Math.max(0, (now - lastPerfTime) / 1000);
    lastPerfTime = now;

    if (!paused) {
      const clampedDelta = Math.min(rawDelta, 0.1);
      elapsed += clampedDelta;
      updateModules(elapsed, clampedDelta);
      controls.update();
      renderFrame();
      needsRender = false;
      return;
    }

    // When paused, skip idle redraws unless OrbitControls moved or a render was requested
    const controlsMoved = controls.update();
    if (controlsMoved || needsRender) {
      renderFrame();
      needsRender = false;
    }
  }

  rafId = window.requestAnimationFrame(animate);

  window.addEventListener('beforeunload', () => {
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('resize', handleResize);
    controls.dispose();
    composer.dispose();
    textures.dispose();
    renderer.dispose();
  });
}

init();
