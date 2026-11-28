import * as THREE from 'three';
import {
  RENDER_LAYERS,
  BASE,
  ELEVATIONS,
  ZONES,
  ANCHORS,
  EAVE_DRIP_POINTS,
  PALETTE,
} from '../core/layout.js';

const GRAVITY = 9.8;
const RAIN_COUNT = 520;
const SPLASH_COUNT = 36;

const RAIN_BOUNDS = Object.freeze({
  minX: -6.8,
  maxX: 6.8,
  minZ: -6.8,
  maxZ: 6.8,
  minY: 0.1,
  maxY: 6.8,
});

const RAIN_VELOCITY = Object.freeze({
  x: -0.55,
  y: -11.5,
  z: 0.35,
});

/**
 * Deterministic PRNG (Mulberry32) so rain, splash, and drip patterns remain
 * reproducible across sessions and deterministic visual checks.
 */
function createRng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function wrapRange(value, min, max) {
  const span = max - min;
  return ((((value - min) % span) + span) % span) + min;
}

/**
 * Generates a soft white radial falloff texture for additive neon/warm rain mist halos.
 */
function createRadialGlowTexture(size = 128) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const half = size * 0.5;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.24, 'rgba(255, 255, 255, 0.62)');
  grad.addColorStop(0.52, 'rgba(255, 255, 255, 0.22)');
  grad.addColorStop(0.78, 'rgba(255, 255, 255, 0.045)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a vertical alpha mask for slender anime rain streaks:
 * feathered upper tail transitioning to a crisp lower droplet head.
 */
function createRainStreakAlphaTexture(width = 16, height = 64) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.0)');
  grad.addColorStop(0.22, 'rgba(255, 255, 255, 0.42)');
  grad.addColorStop(0.74, 'rgba(255, 255, 255, 0.92)');
  grad.addColorStop(0.90, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Builds the three-tier cool/warm contrast lighting rig:
 * 1. Cool rain-night hemisphere + shadow-casting moonlight key + cool back rim
 * 2. Warm interior tea house + east wing shop + gatehouse red lantern point lights
 * 3. Cyberpunk neon cyan / electric blue / magenta wet-surface fill lights
 */
function buildLightingRig() {
  const lightsGroup = new THREE.Group();
  lightsGroup.name = 'RainNightLightingRig';
  lightsGroup.userData.noOutline = true;

  // --- Tier 1: Cool rain-night environment base ---
  const hemiLight = new THREE.HemisphereLight(0x5a7fa6, 0x1d2638, 0.85);
  hemiLight.name = 'RainNightHemiLight';
  hemiLight.position.set(0, 14, 0);
  lightsGroup.add(hemiLight);

  const moonKeyLight = new THREE.DirectionalLight(0x7ca6d8, 1.35);
  moonKeyLight.name = 'MoonlightKeyLight';
  moonKeyLight.position.set(-11, 16, 9);
  moonKeyLight.target.position.set(0, 0, 0);
  moonKeyLight.castShadow = true;
  moonKeyLight.shadow.mapSize.set(2048, 2048);
  moonKeyLight.shadow.camera.left = -10.5;
  moonKeyLight.shadow.camera.right = 10.5;
  moonKeyLight.shadow.camera.top = 10.5;
  moonKeyLight.shadow.camera.bottom = -10.5;
  moonKeyLight.shadow.camera.near = 2.0;
  moonKeyLight.shadow.camera.far = 42.0;
  moonKeyLight.shadow.bias = -0.0005;
  moonKeyLight.shadow.normalBias = 0.02;
  moonKeyLight.shadow.camera.updateProjectionMatrix();
  moonKeyLight.shadow.autoUpdate = false;
  moonKeyLight.shadow.needsUpdate = true;
  lightsGroup.add(moonKeyLight, moonKeyLight.target);

  // Soft cool-blue back rim light to catch wet glazed roof tile specular bands
  const backRimLight = new THREE.DirectionalLight(0x88c4ff, 0.62);
  backRimLight.name = 'WetRoofRimLight';
  backRimLight.position.set(10.5, 10.5, -11.0);
  backRimLight.target.position.set(0, 1.5, 0);
  backRimLight.castShadow = false;
  lightsGroup.add(backRimLight, backRimLight.target);

  // --- Tier 2: Warm tea house & red lantern core lights ---
  const mainHallLightY = ZONES.mainHall.floorY + 1.85;
  const mainHallLightZ = ZONES.mainHall.maxZ - 1.35;

  const mainHallWarmWest = new THREE.PointLight(PALETTE.warmGold, 5.2, 8.5, 1.6);
  mainHallWarmWest.name = 'MainHallWarmLightWest';
  mainHallWarmWest.position.set(ZONES.mainHall.centerX - 1.75, mainHallLightY, mainHallLightZ);
  mainHallWarmWest.castShadow = false;

  const mainHallWarmEast = new THREE.PointLight(PALETTE.warmGold, 5.2, 8.5, 1.6);
  mainHallWarmEast.name = 'MainHallWarmLightEast';
  mainHallWarmEast.position.set(ZONES.mainHall.centerX + 1.75, mainHallLightY, mainHallLightZ);
  mainHallWarmEast.castShadow = false;

  const eastWingWarm = new THREE.PointLight(PALETTE.warmAmber, 4.4, 7.2, 1.6);
  eastWingWarm.name = 'EastWingTeaShopWarmLight';
  eastWingWarm.position.set(
    ZONES.eastWing.centerX - 0.15,
    ZONES.eastWing.floorY + 1.75,
    ZONES.eastWing.maxZ - 2.35
  );
  eastWingWarm.castShadow = false;

  const gatehouseLantern = new THREE.PointLight(PALETTE.lanternRed, 2.8, 5.2, 1.8);
  gatehouseLantern.name = 'GatehouseLanternLight';
  gatehouseLantern.position.set(
    ANCHORS.gatehouseCenter.x,
    ZONES.southWall.gatehouse.eaveY - 0.56,
    ANCHORS.gatehouseCenter.z + 0.18
  );
  gatehouseLantern.castShadow = false;

  // --- Tier 3: Cyberpunk neon wet-wall tinting fill lights ---
  const holoSignNeon = new THREE.PointLight(PALETTE.neonCyan, 2.4, 5.5, 1.8);
  holoSignNeon.name = 'HoloAlleySignNeonLight';
  holoSignNeon.position.set(
    ANCHORS.holoAlleySign.x + 0.12,
    ANCHORS.holoAlleySign.y - 0.55,
    ANCHORS.holoAlleySign.z + 0.35
  );
  holoSignNeon.castShadow = false;

  const vendingNeon = new THREE.PointLight(PALETTE.vendingBlue, 2.2, 4.8, 1.8);
  vendingNeon.name = 'VendingMachineBlueLight';
  vendingNeon.position.set(
    ANCHORS.vendingMachine.x,
    ANCHORS.vendingMachine.y + 1.15,
    ANCHORS.vendingMachine.z + 0.72
  );
  vendingNeon.castShadow = false;

  const alleyScreenNeon = new THREE.PointLight(PALETTE.neonMagenta, 2.0, 5.2, 1.8);
  alleyScreenNeon.name = 'AlleyHoloScreenMagentaLight';
  alleyScreenNeon.position.set(
    ANCHORS.alleyHoloScreen.x + 0.55,
    ANCHORS.alleyHoloScreen.y + 1.45,
    ANCHORS.alleyHoloScreen.z
  );
  alleyScreenNeon.castShadow = false;

  lightsGroup.add(
    mainHallWarmWest,
    mainHallWarmEast,
    eastWingWarm,
    gatehouseLantern,
    holoSignNeon,
    vendingNeon,
    alleyScreenNeon
  );

  const animatedLights = {
    warm: [
      { light: mainHallWarmWest, base: 5.2, f1: 3.1, f2: 7.7, a1: 0.045, a2: 0.028, p1: 0.4, p2: 1.1 },
      { light: mainHallWarmEast, base: 5.2, f1: 2.8, f2: 8.3, a1: 0.045, a2: 0.028, p1: 2.1, p2: 0.6 },
      { light: eastWingWarm, base: 4.4, f1: 3.4, f2: 7.1, a1: 0.042, a2: 0.025, p1: 1.3, p2: 2.4 },
      { light: gatehouseLantern, base: 2.8, f1: 4.2, f2: 10.6, a1: 0.075, a2: 0.045, p1: 0.2, p2: 1.7 },
    ],
    neon: [
      { light: holoSignNeon, base: 2.4, f1: 2.1, f2: 5.7, a1: 0.075, a2: 0.03, p1: 0.0, p2: 0.8 },
      { light: vendingNeon, base: 2.2, f1: 1.6, f2: 4.3, a1: 0.055, a2: 0.02, p1: 1.2, p2: 2.0 },
      { light: alleyScreenNeon, base: 2.0, f1: 2.5, f2: 6.4, a1: 0.085, a2: 0.032, p1: 2.3, p2: 0.5 },
    ],
  };

  return {
    group: lightsGroup,
    animatedLights,
    refs: {
      hemiLight,
      moonKeyLight,
      backRimLight,
      mainHallWarmWest,
      mainHallWarmEast,
      eastWingWarm,
      gatehouseLantern,
      holoSignNeon,
      vendingNeon,
      alleyScreenNeon,
    },
    lightCount: 10,
  };
}

/**
 * Builds the continuous rain streak InstancedMesh and transient ground splash rings,
 * strictly isolated on RENDER_LAYERS.RAIN so planar Reflectors skip them automatically.
 */
function buildRainAndSplashes(rng) {
  const rainGroup = new THREE.Group();
  rainGroup.name = 'RainParticleSystem';
  rainGroup.layers.set(RENDER_LAYERS.RAIN);
  rainGroup.userData.noOutline = true;

  // --- 1. Slender tapered rain streaks (520 instances, Layer 1) ---
  // 3-sided open tapered cylinder stays visible from every camera azimuth unlike a single flat quad
  const rainGeo = new THREE.CylinderGeometry(0.002, 0.0045, 0.56, 3, 1, true);
  const rainAlphaMap = createRainStreakAlphaTexture(16, 64);
  const rainMat = new THREE.MeshBasicMaterial({
    color: 0xb7d9f7,
    transparent: true,
    opacity: 0.22,
    alphaMap: rainAlphaMap,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const rainMesh = new THREE.InstancedMesh(rainGeo, rainMat, RAIN_COUNT);
  rainMesh.name = 'RainStreaksInstanced';
  rainMesh.layers.set(RENDER_LAYERS.RAIN);
  rainMesh.userData.noOutline = true;
  rainMesh.castShadow = false;
  rainMesh.receiveShadow = false;
  rainMesh.frustumCulled = false;
  rainMesh.renderOrder = 2;

  const windDir = new THREE.Vector3(RAIN_VELOCITY.x, RAIN_VELOCITY.y, RAIN_VELOCITY.z).normalize();
  const streakUp = new THREE.Vector3(0, 1, 0);
  // Align local +Y along -windDir so the thicker droplet bottom points in direction of fall
  const rainQuat = new THREE.Quaternion().setFromUnitVectors(streakUp, windDir.clone().negate());

  const spanX = RAIN_BOUNDS.maxX - RAIN_BOUNDS.minX;
  const spanZ = RAIN_BOUNDS.maxZ - RAIN_BOUNDS.minZ;
  const spanY = RAIN_BOUNDS.maxY - RAIN_BOUNDS.minY;

  const rainData = new Array(RAIN_COUNT);
  for (let i = 0; i < RAIN_COUNT; i++) {
    const speedMult = 0.86 + rng() * 0.3;
    const fallSpeed = Math.abs(RAIN_VELOCITY.y) * speedMult;
    const cycleDuration = spanY / fallSpeed;
    const lengthScale = 0.78 + rng() * 0.44;
    const widthScale = 0.85 + rng() * 0.35;

    rainData[i] = {
      baseX: RAIN_BOUNDS.minX + rng() * spanX,
      baseZ: RAIN_BOUNDS.minZ + rng() * spanZ,
      speedMult,
      fallSpeed,
      cycleDuration,
      phaseOffset: i === 0 ? cycleDuration * 0.18 : rng() * cycleDuration,
      lengthScale,
      widthScale,
    };
  }

  rainGroup.add(rainMesh);

  // --- 2. Transient raindrop splash rings on wet street, alley & courtyard (36 instances, Layer 1) ---
  const splashGeo = new THREE.RingGeometry(0.68, 1.0, 20);
  splashGeo.rotateX(-Math.PI / 2);

  const splashAlphas = new Float32Array(SPLASH_COUNT);
  const splashAlphaAttr = new THREE.InstancedBufferAttribute(splashAlphas, 1);
  splashGeo.setAttribute('aAlpha', splashAlphaAttr);

  const splashMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(0xcceeff) },
      uOpacity: { value: 0.62 },
    },
    vertexShader: /* glsl */ `
      attribute float aAlpha;
      varying float vAlpha;

      void main() {
        vAlpha = aAlpha;
        vec4 localPos = vec4( position, 1.0 );
        #ifdef USE_INSTANCING
          localPos = instanceMatrix * localPos;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * localPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vAlpha;

      void main() {
        float a = clamp( vAlpha * uOpacity, 0.0, 0.9 );
        if ( a < 0.01 ) discard;
        gl_FragColor = vec4( uColor, a );

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const splashMesh = new THREE.InstancedMesh(splashGeo, splashMat, SPLASH_COUNT);
  splashMesh.name = 'GroundRainSplashRings';
  splashMesh.layers.set(RENDER_LAYERS.RAIN);
  splashMesh.userData.noOutline = true;
  splashMesh.castShadow = false;
  splashMesh.receiveShadow = false;
  splashMesh.frustumCulled = false;
  splashMesh.renderOrder = 2;

  const splashData = [];

  const isCourtyardSpotClear = (x, z) => {
    const dUmbrella = Math.hypot(x - ANCHORS.umbrellaTable.x, z - ANCHORS.umbrellaTable.z);
    if (dUmbrella < 1.15) return false;
    const dBasin = Math.hypot(x - ANCHORS.stoneBasin.x, z - ANCHORS.stoneBasin.z);
    if (dBasin < 0.72) return false;
    const dVat = Math.hypot(x - ANCHORS.courtyardVat.x, z - ANCHORS.courtyardVat.z);
    if (dVat < 0.58) return false;
    const dPine = Math.hypot(x - ANCHORS.ancientPine.x, z - ANCHORS.ancientPine.z);
    if (dPine < 0.95) return false;
    return true;
  };

  // 16 splashes on South wet stone street (Y = street + 0.03 = 0.03)
  for (let i = 0; i < 16; i++) {
    splashData.push({
      x: ZONES.southStreet.minX + 0.7 + rng() * (ZONES.southStreet.width - 1.4),
      y: ELEVATIONS.street + 0.03,
      z: ZONES.southStreet.minZ + 0.45 + rng() * (ZONES.southStreet.depth - 0.9),
      maxRadius: 0.13 + rng() * 0.07,
      period: 1.25 + rng() * 1.15,
      activeDuration: 0.36 + rng() * 0.14,
      phaseOffset: rng() * 2.4,
    });
  }

  // 8 splashes in East cyber alley (Y = street + 0.03 = 0.03)
  for (let i = 0; i < 8; i++) {
    splashData.push({
      x: ZONES.eastAlley.minX + 0.35 + rng() * (ZONES.eastAlley.width - 0.85),
      y: ELEVATIONS.street + 0.03,
      z: ZONES.eastAlley.minZ + 1.0 + rng() * (ZONES.eastAlley.depth - 1.4),
      maxRadius: 0.12 + rng() * 0.06,
      period: 1.3 + rng() * 1.1,
      activeDuration: 0.35 + rng() * 0.14,
      phaseOffset: rng() * 2.4,
    });
  }

  // 12 splashes on central raised courtyard flagstones (Y = courtyard + 0.03 = 0.17)
  let courtPlaced = 0;
  let attempts = 0;
  while (courtPlaced < 12 && attempts < 120) {
    attempts += 1;
    const x = ZONES.courtyard.minX + 0.55 + rng() * (ZONES.courtyard.width - 1.0);
    const z = ZONES.courtyard.minZ + 0.45 + rng() * (ZONES.courtyard.depth - 0.85);
    if (!isCourtyardSpotClear(x, z)) continue;
    splashData.push({
      x,
      y: ELEVATIONS.courtyard + 0.03,
      z,
      maxRadius: 0.12 + rng() * 0.06,
      period: 1.3 + rng() * 1.15,
      activeDuration: 0.36 + rng() * 0.14,
      phaseOffset: rng() * 2.4,
    });
    courtPlaced += 1;
  }

  // Fallback fill if rejection sampling ever stopped early
  while (splashData.length < SPLASH_COUNT) {
    splashData.push({
      x: ZONES.courtyard.centerX + (rng() - 0.5) * 2.4,
      y: ELEVATIONS.courtyard + 0.03,
      z: ZONES.courtyard.centerZ + (rng() - 0.5) * 2.0,
      maxRadius: 0.14,
      period: 1.5,
      activeDuration: 0.4,
      phaseOffset: rng() * 2.0,
    });
  }

  rainGroup.add(splashMesh);

  return {
    group: rainGroup,
    rainMesh,
    rainData,
    rainQuat,
    splashMesh,
    splashData,
    splashAlphas,
    splashAlphaAttr,
  };
}

/**
 * Builds roof eave water drips from every entry in EAVE_DRIP_POINTS.
 * Each source spawns 3 crystal droplets that swell at the eave, fall under gravity
 * y = startY - 0.5 * g * t^2 to exact targetY (e.g. basin Y=0.56, vat Y=0.72),
 * and trigger a brief white micro-splash upon impact.
 */
function buildEaveDrips(rng) {
  const dripGroup = new THREE.Group();
  dripGroup.name = 'EaveDripSystem';
  dripGroup.layers.set(RENDER_LAYERS.RAIN);
  dripGroup.userData.noOutline = true;

  // Elongated droplet geometry (crystal water bead)
  const dropGeo = new THREE.SphereGeometry(0.022, 8, 8);
  dropGeo.scale(0.82, 1.85, 0.82);

  const dropMat = new THREE.MeshBasicMaterial({
    color: 0xdff5ff,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });

  // Micro-splash components (tiny white rising bead + delicate horizontal flash ring)
  const splashBeadGeo = new THREE.SphereGeometry(0.02, 6, 6);
  const splashRingGeo = new THREE.RingGeometry(0.55, 1.0, 14);
  splashRingGeo.rotateX(-Math.PI / 2);

  const drops = [];
  const DROPS_PER_SOURCE = 3;

  for (let sIdx = 0; sIdx < EAVE_DRIP_POINTS.length; sIdx++) {
    const pt = EAVE_DRIP_POINTS[sIdx];
    const fallDistance = Math.max(0.2, pt.startY - pt.targetY);
    const fallTime = Math.sqrt((2 * fallDistance) / GRAVITY);
    const hangTime = 0.32;
    const splashDuration = 0.24;

    // Align stone basin cadence with baseAndWater's 1.85s ripple period
    const cyclePeriod =
      pt.target === 'stoneBasin'
        ? 1.85
        : Math.max(1.85, hangTime + fallTime + splashDuration + 0.55 + rng() * 0.35);

    // Ensure primary stone basin source has an evenly staggered droplet mid-fall at t=0
    const sourceOffset = sIdx === 0 ? hangTime + fallTime * 0.32 : rng() * cyclePeriod;

    for (let dIdx = 0; dIdx < DROPS_PER_SOURCE; dIdx++) {
      const dropMesh = new THREE.Mesh(dropGeo, dropMat);
      dropMesh.name = `EaveDrop_${pt.id}_${dIdx}`;
      dropMesh.layers.set(RENDER_LAYERS.RAIN);
      dropMesh.userData.noOutline = true;
      dropMesh.castShadow = false;
      dropMesh.receiveShadow = false;
      dropMesh.renderOrder = 2;

      const splashMat = new THREE.MeshBasicMaterial({
        color: 0xf4fbff,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
        side: THREE.DoubleSide,
      });

      const splashRing = new THREE.Mesh(splashRingGeo, splashMat);
      splashRing.name = `EaveSplashRing_${pt.id}_${dIdx}`;
      splashRing.position.set(pt.x, pt.targetY + 0.012, pt.z);
      splashRing.layers.set(RENDER_LAYERS.RAIN);
      splashRing.userData.noOutline = true;
      splashRing.castShadow = false;
      splashRing.receiveShadow = false;
      splashRing.renderOrder = 3;
      splashRing.visible = false;

      const splashBead = new THREE.Mesh(splashBeadGeo, splashMat);
      splashBead.name = `EaveSplashBead_${pt.id}_${dIdx}`;
      splashBead.position.set(pt.x, pt.targetY + 0.02, pt.z);
      splashBead.layers.set(RENDER_LAYERS.RAIN);
      splashBead.userData.noOutline = true;
      splashBead.castShadow = false;
      splashBead.receiveShadow = false;
      splashBead.renderOrder = 3;
      splashBead.visible = false;

      dripGroup.add(dropMesh, splashRing, splashBead);

      const stagger = (dIdx / DROPS_PER_SOURCE) * cyclePeriod;
      const phaseOffset = (sourceOffset + stagger) % cyclePeriod;

      drops.push({
        id: `${pt.id}_${dIdx}`,
        x: pt.x,
        z: pt.z,
        startY: pt.startY,
        targetY: pt.targetY,
        rippleRadius: pt.rippleRadius || 0.28,
        hangTime,
        fallTime,
        splashDuration,
        cyclePeriod,
        phaseOffset,
        dropMesh,
        splashRing,
        splashBead,
        splashMat,
      });
    }
  }

  return { group: dripGroup, drops };
}

/**
 * Builds subtle additive radial rain-mist halos around holographic signage,
 * the glowing vending machine, and the main tea house warm windows.
 */
function buildHolographicRainMist() {
  const mistGroup = new THREE.Group();
  mistGroup.name = 'HolographicRainMist';
  mistGroup.userData.noOutline = true;

  const glowTex = createRadialGlowTexture(128);

  const haloConfigs = [
    // "听雨巷" holographic alley sign (cyan core + subtle violet fringe)
    {
      name: 'HoloAlleySignMistCyan',
      pos: [ANCHORS.holoAlleySign.x + 0.04, ANCHORS.holoAlleySign.y - 0.58, ANCHORS.holoAlleySign.z + 0.18],
      color: PALETTE.neonCyan,
      scale: [1.55, 1.85],
      baseOpacity: 0.17,
      speed: 2.1,
      phase: 0.2,
    },
    {
      name: 'HoloAlleySignMistViolet',
      pos: [ANCHORS.holoAlleySign.x + 0.08, ANCHORS.holoAlleySign.y - 0.85, ANCHORS.holoAlleySign.z + 0.16],
      color: PALETTE.neonViolet,
      scale: [1.22, 1.42],
      baseOpacity: 0.14,
      speed: 2.5,
      phase: 1.5,
    },
    // East alley holographic screen (magenta glow + soft cyan edge)
    {
      name: 'AlleyHoloScreenMistMagenta',
      pos: [ANCHORS.alleyHoloScreen.x + 0.24, ANCHORS.alleyHoloScreen.y + 1.42, ANCHORS.alleyHoloScreen.z],
      color: PALETTE.neonMagenta,
      scale: [1.72, 1.85],
      baseOpacity: 0.17,
      speed: 2.4,
      phase: 2.2,
    },
    {
      name: 'AlleyHoloScreenMistCyan',
      pos: [ANCHORS.alleyHoloScreen.x + 0.28, ANCHORS.alleyHoloScreen.y + 1.72, ANCHORS.alleyHoloScreen.z],
      color: PALETTE.neonCyan,
      scale: [1.25, 1.25],
      baseOpacity: 0.14,
      speed: 1.9,
      phase: 0.9,
    },
    // Vending machine front display electric-blue scatter
    {
      name: 'VendingMachineMistBlue',
      pos: [ANCHORS.vendingMachine.x, ANCHORS.vendingMachine.y + 1.18, ANCHORS.vendingMachine.z + 0.48],
      color: PALETTE.vendingBlue,
      scale: [1.45, 1.65],
      baseOpacity: 0.18,
      speed: 1.6,
      phase: 1.1,
    },
    // North main tea house warm window rain-mist scatter (west & east bays)
    {
      name: 'MainHallWindowMistWest',
      pos: [ZONES.mainHall.centerX - 1.75, ZONES.mainHall.floorY + 1.52, ZONES.mainHall.maxZ + 0.22],
      color: PALETTE.warmGold,
      scale: [2.05, 1.5],
      baseOpacity: 0.16,
      speed: 1.8,
      phase: 0.4,
    },
    {
      name: 'MainHallWindowMistEast',
      pos: [ZONES.mainHall.centerX + 1.75, ZONES.mainHall.floorY + 1.52, ZONES.mainHall.maxZ + 0.22],
      color: PALETTE.warmAmber,
      scale: [2.05, 1.5],
      baseOpacity: 0.15,
      speed: 1.7,
      phase: 2.0,
    },
    // Gatehouse red lantern delicate rain halo
    {
      name: 'GatehouseLanternMist',
      pos: [
        ANCHORS.gatehouseCenter.x,
        ZONES.southWall.gatehouse.eaveY - 0.52,
        ANCHORS.gatehouseCenter.z + 0.16,
      ],
      color: PALETTE.lanternGlow,
      scale: [1.15, 1.0],
      baseOpacity: 0.14,
      speed: 2.8,
      phase: 0.7,
    },
  ];

  const mistItems = [];
  for (const cfg of haloConfigs) {
    const mat = new THREE.SpriteMaterial({
      map: glowTex,
      color: cfg.color,
      transparent: true,
      opacity: cfg.baseOpacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.name = cfg.name;
    sprite.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    sprite.scale.set(cfg.scale[0], cfg.scale[1], 1);
    sprite.userData.noOutline = true;
    sprite.renderOrder = 3;

    mistGroup.add(sprite);
    mistItems.push({
      sprite,
      material: mat,
      baseScaleX: cfg.scale[0],
      baseScaleY: cfg.scale[1],
      baseOpacity: cfg.baseOpacity,
      speed: cfg.speed,
      phase: cfg.phase,
    });
  }

  return { group: mistGroup, mistItems };
}

/**
 * Creates the complete lighting, rain particle, eave drip, and holographic mist VFX
 * module for the "Neon Rain Courtyard" diorama.
 */
export function createAtmosphereAndVfx({ scene, textures } = {}) {
  void scene;
  void textures;

  const group = new THREE.Group();
  group.name = 'AtmosphereAndVfx';

  const rng = createRng(20261128);

  const lighting = buildLightingRig();
  const rainSystem = buildRainAndSplashes(rng);
  const eaveDrips = buildEaveDrips(rng);
  const mistSystem = buildHolographicRainMist();

  group.add(lighting.group, rainSystem.group, eaveDrips.group, mistSystem.group);

  // Pre-allocated scratch math objects (zero per-frame heap allocation)
  const tmpMatrix = new THREE.Matrix4();
  const tmpPos = new THREE.Vector3();
  const tmpScale = new THREE.Vector3();
  const identityQuat = new THREE.Quaternion();

  const diagnostics = {
    module: 'atmosphereAndVfx',
    rainCount: RAIN_COUNT,
    rainLayer: RENDER_LAYERS.RAIN,
    splashCount: SPLASH_COUNT,
    eaveDripSourceCount: EAVE_DRIP_POINTS.length,
    eaveDripDropCount: eaveDrips.drops.length,
    mistHaloCount: mistSystem.mistItems.length,
    lightCount: lighting.lightCount,
    shadowMapSize: 2048,
    shadowCameraBounds: 10.5,
    elapsed: 0,
    rainSampleY: 0,
    dripSampleY: 0,
    warmLightIntensity: lighting.refs.mainHallWarmWest.intensity,
    lanternLightIntensity: lighting.refs.gatehouseLantern.intensity,
    neonCyanLightIntensity: lighting.refs.holoSignNeon.intensity,
  };

  function update(elapsed, _delta) {
    const t = Number.isFinite(elapsed) ? elapsed : 0;
    diagnostics.elapsed = t;

    // 1. Update falling rain streaks (Layer 1, bounded strictly above diorama base)
    const { rainMesh, rainData, rainQuat } = rainSystem;
    for (let i = 0; i < rainData.length; i++) {
      const d = rainData[i];
      const tCycle = (((t + d.phaseOffset) % d.cycleDuration) + d.cycleDuration) % d.cycleDuration;
      const y = RAIN_BOUNDS.maxY - d.fallSpeed * tCycle;
      const x = wrapRange(d.baseX + RAIN_VELOCITY.x * d.speedMult * tCycle, RAIN_BOUNDS.minX, RAIN_BOUNDS.maxX);
      const z = wrapRange(d.baseZ + RAIN_VELOCITY.z * d.speedMult * tCycle, RAIN_BOUNDS.minZ, RAIN_BOUNDS.maxZ);

      tmpPos.set(x, y, z);
      tmpScale.set(d.widthScale, d.lengthScale, d.widthScale);
      tmpMatrix.compose(tmpPos, rainQuat, tmpScale);
      rainMesh.setMatrixAt(i, tmpMatrix);

      if (i === 0) {
        diagnostics.rainSampleY = y;
      }
    }
    rainMesh.instanceMatrix.needsUpdate = true;

    // 2. Update ground raindrop splash rings (Layer 1)
    const { splashMesh, splashData, splashAlphas, splashAlphaAttr } = rainSystem;
    for (let i = 0; i < splashData.length; i++) {
      const s = splashData[i];
      const localT = (((t + s.phaseOffset) % s.period) + s.period) % s.period;

      if (localT < s.activeDuration) {
        const u = localT / s.activeDuration;
        const eased = 1.0 - Math.pow(1.0 - u, 2.0);
        const radius = 0.022 + eased * (s.maxRadius - 0.022);
        const fadeIn = Math.min(1.0, u / 0.14);
        const fadeOut = Math.pow(Math.max(0.0, 1.0 - u), 1.45);

        tmpPos.set(s.x, s.y, s.z);
        tmpScale.set(radius, 1.0, radius);
        tmpMatrix.compose(tmpPos, identityQuat, tmpScale);
        splashMesh.setMatrixAt(i, tmpMatrix);
        splashAlphas[i] = fadeIn * fadeOut;
      } else {
        tmpPos.set(s.x, s.y, s.z);
        tmpScale.set(0.0001, 0.0001, 0.0001);
        tmpMatrix.compose(tmpPos, identityQuat, tmpScale);
        splashMesh.setMatrixAt(i, tmpMatrix);
        splashAlphas[i] = 0.0;
      }
    }
    splashMesh.instanceMatrix.needsUpdate = true;
    splashAlphaAttr.needsUpdate = true;

    // 3. Update roof eave water drips (gravity free-fall y = startY - 0.5 * g * t^2) & micro-splashes
    const { drops } = eaveDrips;
    let recordedBasinDropY = null;

    for (let i = 0; i < drops.length; i++) {
      const dr = drops[i];
      const tLocal = (((t + dr.phaseOffset) % dr.cyclePeriod) + dr.cyclePeriod) % dr.cyclePeriod;
      const impactEnd = dr.hangTime + dr.fallTime;
      const splashEnd = impactEnd + dr.splashDuration;

      if (tLocal < dr.hangTime) {
        // Clinging & swelling at the roof eave before detachment
        const swell = 0.32 + 0.68 * (tLocal / dr.hangTime);
        dr.dropMesh.visible = true;
        dr.dropMesh.position.set(dr.x, dr.startY - 0.02 * swell, dr.z);
        dr.dropMesh.scale.set(swell * 0.95, swell * 0.85, swell * 0.95);
        dr.splashRing.visible = false;
        dr.splashBead.visible = false;
        dr.splashMat.opacity = 0.0;
      } else if (tLocal < impactEnd) {
        // Gravity-accelerated free-fall to exact targetY
        const tFall = tLocal - dr.hangTime;
        const y = Math.max(dr.targetY, dr.startY - 0.5 * GRAVITY * tFall * tFall);
        const speedProgress = Math.min(1.0, tFall / dr.fallTime);

        dr.dropMesh.visible = true;
        dr.dropMesh.position.set(dr.x, y, dr.z);
        dr.dropMesh.scale.set(
          1.0 - speedProgress * 0.16,
          1.0 + speedProgress * 0.5,
          1.0 - speedProgress * 0.16
        );
        dr.splashRing.visible = false;
        dr.splashBead.visible = false;
        dr.splashMat.opacity = 0.0;

        if (i < 3 && recordedBasinDropY === null) {
          recordedBasinDropY = y;
        }
      } else if (tLocal < splashEnd) {
        // Brief white micro-splash at exact impact point (basin, vat, courtyard, street, alley)
        const u = (tLocal - impactEnd) / dr.splashDuration;
        const ringRadius = 0.024 + (1.0 - Math.pow(1.0 - u, 2.0)) * (dr.rippleRadius * 0.28);
        const beadArcY = dr.targetY + 0.015 + Math.sin(u * Math.PI) * 0.085;
        const opacity = Math.pow(1.0 - u, 1.35) * 0.88;

        dr.dropMesh.visible = false;
        dr.splashRing.visible = true;
        dr.splashRing.scale.set(ringRadius, 1.0, ringRadius);

        dr.splashBead.visible = u < 0.72;
        dr.splashBead.position.set(dr.x, beadArcY, dr.z);
        const beadScale = Math.max(0.2, (1.0 - u) * 0.95);
        dr.splashBead.scale.set(beadScale, beadScale * 1.25, beadScale);

        dr.splashMat.opacity = opacity;
      } else {
        // Brief pause before next droplet gathers
        dr.dropMesh.visible = false;
        dr.splashRing.visible = false;
        dr.splashBead.visible = false;
        dr.splashMat.opacity = 0.0;
      }
    }

    diagnostics.dripSampleY =
      recordedBasinDropY !== null ? recordedBasinDropY : drops[0].dropMesh.position.y;

    // 4. Dual-frequency candle/hearth flicker on warm tea house & red lantern lights
    const { warm, neon } = lighting.animatedLights;
    for (let i = 0; i < warm.length; i++) {
      const item = warm[i];
      const mod =
        1.0 +
        item.a1 * Math.sin(t * item.f1 + item.p1) +
        item.a2 * Math.sin(t * item.f2 + item.p2);
      item.light.intensity = item.base * mod;
    }

    // 5. Gentle breathing on cyberpunk neon fill lights
    for (let i = 0; i < neon.length; i++) {
      const item = neon[i];
      const mod =
        1.0 +
        item.a1 * Math.sin(t * item.f1 + item.p1) +
        item.a2 * Math.sin(t * item.f2 + item.p2);
      item.light.intensity = item.base * mod;
    }

    // 6. Subtle breathing on holographic & warm window rain-mist halos
    const { mistItems } = mistSystem;
    for (let i = 0; i < mistItems.length; i++) {
      const m = mistItems[i];
      const wave = Math.sin(t * m.speed + m.phase);
      m.material.opacity = m.baseOpacity * (0.9 + 0.1 * wave);
      const scaleBreath = 1.0 + 0.035 * Math.sin(t * m.speed * 0.8 + m.phase);
      m.sprite.scale.set(m.baseScaleX * scaleBreath, m.baseScaleY * scaleBreath, 1);
    }

    diagnostics.warmLightIntensity = lighting.refs.mainHallWarmWest.intensity;
    diagnostics.lanternLightIntensity = lighting.refs.gatehouseLantern.intensity;
    diagnostics.neonCyanLightIntensity = lighting.refs.holoSignNeon.intensity;
  }

  // Initialize dynamic transforms, light intensities, and diagnostics at t = 0
  update(0, 0);

  return { group, update, diagnostics };
}
