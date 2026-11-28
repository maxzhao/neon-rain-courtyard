import * as THREE from 'three';
import {
  ANCHORS,
  BASE,
  ELEVATIONS,
  PALETTE,
  ZONES,
} from '../core/layout.js';
import {
  addEdgeOutline,
  addHullOutline,
  createHologramMaterial,
  createToonMaterial,
  createWaterRippleMaterial,
} from '../core/toonPipeline.js';

/**
 * Deterministic Mulberry32 PRNG so botanical clusters, raindrops,
 * and cyber decals stay consistent across renders.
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

function setShadows(object, cast = true, receive = true) {
  object.traverse((child) => {
    if (child.isMesh && !child.userData?.isOutline) {
      child.castShadow = cast;
      child.receiveShadow = receive;
    }
  });
  return object;
}

/**
 * Builds a tapered organic tube along a 3D CatmullRomCurve3 using parallel
 * transport frames, giving gnarled bonsai trunks and branches smooth thinning.
 */
function createTaperedTubeGeometry(
  curve,
  tubularSegments,
  radiusStart,
  radiusEnd,
  radialSegments = 8
) {
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const vertex = new THREE.Vector3();
  const normal = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const u = i / tubularSegments;
    const p = curve.getPointAt(u);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    // Slight organic gnarl wave along trunk
    const gnarl = 1.0 + Math.sin(u * Math.PI * 5.0) * 0.06;
    const r = THREE.MathUtils.lerp(radiusStart, radiusEnd, Math.pow(u, 0.85)) * gnarl;

    for (let j = 0; j <= radialSegments; j++) {
      const v = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(v);
      const cos = -Math.cos(v);

      normal.x = cos * N.x + sin * B.x;
      normal.y = cos * N.y + sin * B.y;
      normal.z = cos * N.z + sin * B.z;
      normal.normalize();

      vertex.x = p.x + r * normal.x;
      vertex.y = p.y + r * normal.y;
      vertex.z = p.z + r * normal.z;

      positions.push(vertex.x, vertex.y, vertex.z);
      normals.push(normal.x, normal.y, normal.z);
      uvs.push(j / radialSegments, u);
    }
  }

  const stride = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Generates an arched, grooved banana leaf geometry oriented along +Z
 * from the stem at origin so pivoting at the base sways naturally.
 */
function createBananaLeafGeometry(length = 1.15, width = 0.42, arch = 0.32) {
  const segLen = 12;
  const segWid = 6;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segLen; i++) {
    const v = i / segLen;
    // Narrow petiole base widening to lush blade and tapering to pointed tip
    const profile =
      v < 0.12
        ? THREE.MathUtils.lerp(0.08, 0.42, v / 0.12)
        : Math.sin(Math.pow((v - 0.06) / 0.94, 0.72) * Math.PI);
    const halfW = Math.max(0.014, profile * width * 0.5);

    const z = v * length;
    // Graceful upward arch then drooping rain-heavy tip
    const ySpine = Math.sin(v * Math.PI * 0.85) * arch - Math.pow(v, 2.4) * (arch * 0.95);

    for (let j = 0; j <= segWid; j++) {
      const u = j / segWid;
      const side = (u - 0.5) * 2.0; // -1..+1
      // Midrib V-trough plus subtle lateral curl
      const edgeLift = Math.abs(side) * 0.045 * profile - Math.pow(Math.abs(side), 2.4) * 0.032;
      const x = side * halfW;
      const y = ySpine + edgeLift;

      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  const stride = segWid + 1;
  for (let i = 0; i < segLen; i++) {
    for (let j = 0; j < segWid; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a slender pointed bamboo leaf blade extending along +Z.
 */
function createBambooLeafGeometry(length = 0.28, width = 0.046) {
  const positions = [
    0, 0, 0,
    -width * 0.5, 0.008, length * 0.36,
    width * 0.5, 0.008, length * 0.36,
    -width * 0.34, 0.002, length * 0.72,
    width * 0.34, 0.002, length * 0.72,
    0, -0.022, length,
  ];
  const uvs = [
    0.5, 0,
    0, 0.36,
    1, 0.36,
    0.15, 0.72,
    0.85, 0.72,
    0.5, 1,
  ];
  const indices = [
    0, 2, 1,
    1, 2, 3,
    2, 4, 3,
    3, 4, 5,
  ];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Procedural painted oil-paper umbrella texture (vermilion/warm-orange ribs & cloud band).
 */
function createUmbrellaCanvasTexture() {
  if (typeof document === 'undefined') return null;
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const cx = size * 0.5;
  const cy = size * 0.5;
  const rad = size * 0.49;

  // Radial warm vermilion-to-amber gradient
  const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, rad);
  grad.addColorStop(0.0, '#6B241A');
  grad.addColorStop(0.14, '#D95E3E');
  grad.addColorStop(0.48, '#C84B3C');
  grad.addColorStop(0.82, '#B54035');
  grad.addColorStop(0.94, '#8A2820');
  grad.addColorStop(1.0, '#5A1B16');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Decorative warm cream painted concentric rings
  ctx.strokeStyle = 'rgba(255, 224, 172, 0.55)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, rad * 0.76, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 186, 98, 0.48)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, rad * 0.68, 0, Math.PI * 2);
  ctx.stroke();

  // Stylized plum blossom & petal accents
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + 0.1;
    const px = cx + Math.cos(a) * rad * 0.54;
    const py = cy + Math.sin(a) * rad * 0.54;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 232, 194, 0.62)' : 'rgba(255, 198, 124, 0.52)';
    ctx.beginPath();
    ctx.arc(px, py, 9, 0, Math.PI * 2);
    ctx.fill();

    // Small companion petal
    ctx.beginPath();
    ctx.arc(px + Math.cos(a + 0.5) * 14, py + Math.sin(a + 0.5) * 14, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 24 radial bamboo rib seams
  ctx.strokeStyle = 'rgba(54, 18, 14, 0.55)';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural subtle cyber direction sign texture for east alley wall & pole plate.
 */
function createCyberBadgeTexture(title, subtitle, accentHex = '#38E8FF') {
  if (typeof document === 'undefined') return null;
  const w = 256;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#0D1829';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  ctx.fillStyle = accentHex;
  ctx.fillRect(18, 18, 10, h - 36);

  ctx.fillStyle = '#E8FCFF';
  ctx.font = 'bold 34px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 42, 48);

  ctx.fillStyle = '#FFBC63';
  ctx.font = 'bold 18px monospace';
  ctx.fillText(subtitle, 42, 90);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedLanternGlowTex = tex;
  return tex;
}

/**
 * Soft radial gradient CanvasTexture for warm outdoor lantern glow sprites.
 */
let cachedLanternGlowTex = null;
function createLanternGlowTexture() {
  if (cachedLanternGlowTex) return cachedLanternGlowTex;
  if (typeof document === 'undefined') return null;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const half = size * 0.5;
  const grad = ctx.createRadialGradient(half, half, 4, half, half, half);
  grad.addColorStop(0.0, 'rgba(255, 168, 96, 0.78)');
  grad.addColorStop(0.28, 'rgba(255, 118, 56, 0.42)');
  grad.addColorStop(0.62, 'rgba(255, 86, 40, 0.12)');
  grad.addColorStop(1.0, 'rgba(255, 70, 32, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Volumetric light cone ShaderMaterial with longitudinal + Fresnel edge falloff,
 * eliminating hard geometric cone edges.
 */
function createSoftLightConeMaterial({ color = 0x8be8ff, opacity = 0.05 } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4( position, 1.0 );
        vNormalView = normalize( normalMatrix * normal );
        vViewDir = normalize( -mvPos.xyz );
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;

      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        // Vertical attenuation: soft near bottom open rim (vUv.y = 0) and feathered near apex (vUv.y = 1)
        float verticalFade = smoothstep( 0.0, 0.46, vUv.y ) * smoothstep( 1.0, 0.80, vUv.y );
        // Fresnel edge fade: bright along center axis, zero at silhouette edges
        float ndv = abs( dot( normalize( vNormalView ), normalize( vViewDir ) ) );
        float edgeFade = pow( ndv, 1.85 );

        float alpha = verticalFade * edgeFade * uOpacity;
        if ( alpha < 0.001 ) discard;
        gl_FragColor = vec4( uColor, alpha );
      }
    `,
  });
}

/**
 * Builds all traditional Chinese garden foliage, courtyard & street props,
 * cyberpunk neon strips, holograms, vending machine, utility poles with sagging wires,
 * eaves security camera, and hovering micro-drone.
 */
export function createStreetCyberAndFoliage({ textures = {} } = {}) {
  const rng = createRng(208809);
  const group = new THREE.Group();
  group.name = 'StreetCyberAndFoliage';

  // Animation registries
  const windSwayItems = [];
  const neonStripEntries = [];
  const hologramMaterials = [];
  const lanternEntries = [];
  const streetLightEntries = [];
  const beaconMaterials = [];
  const waterMaterials = [];
  const floatingDecoItems = [];
  const droneRotors = [];

  // Shared materials
  const matDarkMetal = createToonMaterial({
    color: 0x2a3545,
    shadeColor: PALETTE.coolShade,
    wetness: 0.42,
    roughness: 0.4,
  });
  const matLightMetal = createToonMaterial({
    color: 0x5d6e82,
    shadeColor: PALETTE.coolShade,
    wetness: 0.5,
    roughness: 0.35,
  });
  const matWarmWood = createToonMaterial({
    color: 0xa66a42,
    map: textures.warmWood || null,
    shadeColor: PALETTE.warmShade,
    wetness: 0.45,
    roughness: 0.45,
  });
  const matOldWood = createToonMaterial({
    color: 0x73452a,
    map: textures.warmWood || null,
    shadeColor: PALETTE.warmShade,
    wetness: 0.48,
    roughness: 0.5,
  });
  const matDarkWood = createToonMaterial({
    color: PALETTE.darkWood,
    shadeColor: PALETTE.warmShade,
    wetness: 0.35,
    roughness: 0.55,
  });
  const matStone = createToonMaterial({
    color: 0x6f7f91,
    shadeColor: PALETTE.coolShade,
    wetness: 0.46,
    roughness: 0.48,
  });
  const matDarkStone = createToonMaterial({
    color: PALETTE.wetStoneDark,
    shadeColor: PALETTE.coolShade,
    wetness: 0.52,
    roughness: 0.42,
  });
  const matRaindrop = new THREE.MeshBasicMaterial({
    color: 0xd4f4ff,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
  });
  const sharedRaindropGeo = new THREE.SphereGeometry(0.015, 7, 6);

  function addRaindrop(parent, x, y, z, scale = 1.0) {
    const drop = new THREE.Mesh(sharedRaindropGeo, matRaindrop);
    drop.position.set(x, y, z);
    drop.scale.set(scale, scale * 0.72, scale * 1.15);
    drop.userData.noOutline = true;
    parent.add(drop);
    return drop;
  }

  function registerWind(pivot, ampX, ampZ, speed, phase) {
    windSwayItems.push({
      pivot,
      baseRotX: pivot.rotation.x,
      baseRotZ: pivot.rotation.z,
      ampX,
      ampZ,
      speed,
      phase,
    });
  }

  // =========================================================================
  // 1. CHINESE GARDEN FOLIAGE & RAINDROPS
  // =========================================================================
  const foliageGroup = new THREE.Group();
  foliageGroup.name = 'GardenFoliage';
  group.add(foliageGroup);

  // --- 1A. West Corner Ancient Pine (ANCHORS.ancientPine: -5.6, 0.14, 2.9) ---
  {
    const pineRoot = new THREE.Group();
    pineRoot.name = 'AncientPine';
    pineRoot.position.set(
      ANCHORS.ancientPine.x,
      ANCHORS.ancientPine.y,
      ANCHORS.ancientPine.z
    );
    foliageGroup.add(pineRoot);

    const matBark = createToonMaterial({
      color: 0x4b3326,
      shadeColor: PALETTE.warmShade,
      wetness: 0.34,
      roughness: 0.65,
    });
    const matPineDark = createToonMaterial({
      color: 0x224842,
      shadeColor: PALETTE.foliageShade,
      wetness: 0.42,
      roughness: 0.5,
    });
    const matPineMid = createToonMaterial({
      color: PALETTE.pineNeedle,
      shadeColor: PALETTE.foliageShade,
      wetness: 0.55,
      roughness: 0.42,
    });
    const matPineLight = createToonMaterial({
      color: PALETTE.pineLight,
      shadeColor: PALETTE.foliageShade,
      wetness: 0.68,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.34,
    });

    // Stone planter rim & damp moss mound at trunk base
    const mound = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.62, 0.22, 12), matPineDark);
    mound.position.y = 0.08;
    pineRoot.add(mound);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.18;
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.14 + (i % 3) * 0.03, 0),
        matDarkStone
      );
      rock.position.set(Math.cos(a) * 0.56, 0.09, Math.sin(a) * 0.56);
      rock.scale.set(1.2, 0.72, 1.0);
      rock.rotation.set(i * 0.4, a, i * 0.2);
      pineRoot.add(rock);
    }

    // Exposed gnarled surface roots
    const rootCurves = [
      [new THREE.Vector3(0, 0.36, 0), new THREE.Vector3(-0.28, 0.14, 0.24), new THREE.Vector3(-0.52, 0.02, 0.44)],
      [new THREE.Vector3(0, 0.32, 0), new THREE.Vector3(0.24, 0.14, 0.22), new THREE.Vector3(0.46, 0.02, 0.34)],
      [new THREE.Vector3(0, 0.32, 0), new THREE.Vector3(-0.22, 0.12, -0.26), new THREE.Vector3(-0.44, 0.02, -0.42)],
    ];
    for (const pts of rootCurves) {
      const rMesh = new THREE.Mesh(
        createTaperedTubeGeometry(new THREE.CatmullRomCurve3(pts), 8, 0.11, 0.035, 6),
        matBark
      );
      pineRoot.add(rMesh);
      addHullOutline(rMesh, { scale: 1.04 });
    }

    // Main gnarled bonsai trunk rising gracefully while staying well inside X >= -7.6, Z <= 7.4
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 0.10, 0.0),
      new THREE.Vector3(-0.38, 0.90, 0.40),
      new THREE.Vector3(-0.54, 1.80, 0.26),
      new THREE.Vector3(-0.18, 2.70, -0.05),
      new THREE.Vector3(-0.48, 3.66, -0.20),
      new THREE.Vector3(-0.14, 4.52, -0.16),
    ]);
    const trunkMesh = new THREE.Mesh(
      createTaperedTubeGeometry(trunkCurve, 26, 0.22, 0.065, 9),
      matBark
    );
    trunkMesh.name = 'AncientPineTrunk';
    pineRoot.add(trunkMesh);
    addHullOutline(trunkMesh, { scale: 1.04 });

    // Sculpted bonsai limbs: south-leaning branch reaches over south low wall (z=4.4)
    const branches = [
      {
        // Dramatic south limb arching over west low wall (world ends ~ -6.12, 2.52, 4.88)
        pts: [
          new THREE.Vector3(-0.46, 1.56, 0.30),
          new THREE.Vector3(-0.60, 1.98, 1.15),
          new THREE.Vector3(-0.50, 2.38, 1.98),
        ],
        r0: 0.115,
        r1: 0.042,
      },
      {
        // Secondary low west limb (pad outer edge stays strictly >= -7.45)
        pts: [
          new THREE.Vector3(-0.52, 1.96, 0.22),
          new THREE.Vector3(-0.80, 2.26, 0.44),
          new THREE.Vector3(-0.96, 2.40, 0.66),
        ],
        r0: 0.095,
        r1: 0.036,
      },
      {
        // Mid courtyard-facing limb framing tea umbrella
        pts: [
          new THREE.Vector3(-0.22, 2.64, -0.02),
          new THREE.Vector3(0.32, 2.86, 0.38),
          new THREE.Vector3(0.88, 2.98, 0.56),
        ],
        r0: 0.092,
        r1: 0.035,
      },
      {
        // Upper west limb (pad outer edge stays strictly >= -7.45)
        pts: [
          new THREE.Vector3(-0.44, 3.48, -0.16),
          new THREE.Vector3(-0.74, 3.72, -0.08),
          new THREE.Vector3(-0.94, 3.84, 0.06),
        ],
        r0: 0.082,
        r1: 0.032,
      },
      {
        // Upper east-north limb arching beside main hall eaves
        pts: [
          new THREE.Vector3(-0.38, 3.86, -0.20),
          new THREE.Vector3(0.28, 4.08, -0.32),
          new THREE.Vector3(0.92, 4.18, -0.30),
        ],
        r0: 0.078,
        r1: 0.030,
      },
      {
        // Upper south-leaning tier
        pts: [
          new THREE.Vector3(-0.30, 4.12, -0.18),
          new THREE.Vector3(-0.24, 4.32, 0.38),
          new THREE.Vector3(-0.14, 4.44, 0.82),
        ],
        r0: 0.068,
        r1: 0.028,
      },
    ];

    for (const b of branches) {
      const bMesh = new THREE.Mesh(
        createTaperedTubeGeometry(new THREE.CatmullRomCurve3(b.pts), 14, b.r0, b.r1, 7),
        matBark
      );
      pineRoot.add(bMesh);
      addHullOutline(bMesh, { scale: 1.045 });
    }

    // Layered anime cloud-pad pine needle clusters
    // Every cluster world bound checked strictly inside x >= -7.6, z <= 7.4
    const cloudPads = [
      { pos: [-0.50, 2.46, 2.02], rx: 0.70, ry: 0.24, rz: 0.60 }, // overhanging south low wall
      { pos: [-0.16, 2.28, 1.56], rx: 0.56, ry: 0.20, rz: 0.48 },
      { pos: [-0.94, 2.50, 0.70], rx: 0.64, ry: 0.23, rz: 0.54 }, // west low tier
      { pos: [0.92, 3.06, 0.58], rx: 0.74, ry: 0.25, rz: 0.60 }, // courtyard overhang
      { pos: [0.22, 3.22, 0.74], rx: 0.62, ry: 0.22, rz: 0.52 },
      { pos: [-0.92, 3.92, 0.06], rx: 0.66, ry: 0.24, rz: 0.56 }, // upper west
      { pos: [0.95, 4.26, -0.30], rx: 0.76, ry: 0.26, rz: 0.60 }, // upper east
      { pos: [-0.14, 4.52, 0.82], rx: 0.68, ry: 0.24, rz: 0.56 }, // upper south
      { pos: [-0.18, 4.74, -0.16], rx: 0.90, ry: 0.30, rz: 0.72 }, // crown apex
      { pos: [0.34, 4.56, 0.26], rx: 0.64, ry: 0.24, rz: 0.54 },
    ];

    const cloudGeo = new THREE.IcosahedronGeometry(1.0, 1);

    cloudPads.forEach((pad, idx) => {
      const padPivot = new THREE.Group();
      padPivot.position.set(pad.pos[0], pad.pos[1], pad.pos[2]);
      pineRoot.add(padPivot);

      // Dark underside belly
      const under = new THREE.Mesh(cloudGeo, matPineDark);
      under.scale.set(pad.rx * 0.92, pad.ry * 0.68, pad.rz * 0.92);
      under.position.set(0, -pad.ry * 0.35, 0);
      padPivot.add(under);

      // Main sculpted cloud silhouette + subtle hull outline
      const mainLobe = new THREE.Mesh(cloudGeo, matPineMid);
      mainLobe.scale.set(pad.rx, pad.ry, pad.rz);
      mainLobe.rotation.y = idx * 0.7;
      padPivot.add(mainLobe);
      addHullOutline(mainLobe, { scale: 1.036 });

      // Clustered secondary needle puffs for painterly layered look
      const puffs = 5;
      for (let p = 0; p < puffs; p++) {
        const angle = (p / puffs) * Math.PI * 2 + idx * 0.45;
        const dist = 0.38 + rng() * 0.22;
        const puff = new THREE.Mesh(
          cloudGeo,
          p % 2 === 0 ? matPineLight : matPineMid
        );
        puff.scale.set(
          pad.rx * (0.42 + rng() * 0.16),
          pad.ry * (0.58 + rng() * 0.18),
          pad.rz * (0.42 + rng() * 0.16)
        );
        puff.position.set(
          Math.cos(angle) * pad.rx * dist,
          pad.ry * (0.14 + (p % 2) * 0.18),
          Math.sin(angle) * pad.rz * dist
        );
        puff.rotation.set(rng() * 0.2, angle, rng() * 0.2);
        padPivot.add(puff);
      }

      // Highlighted top crown puff
      const topHighlight = new THREE.Mesh(cloudGeo, matPineLight);
      topHighlight.scale.set(pad.rx * 0.56, pad.ry * 0.52, pad.rz * 0.54);
      topHighlight.position.set(-pad.rx * 0.08, pad.ry * 0.46, pad.rz * 0.06);
      padPivot.add(topHighlight);

      registerWind(padPivot, 0.022, 0.028, 1.35 + (idx % 3) * 0.18, idx * 0.85);
    });

    setShadows(pineRoot, true, true);
  }

  // --- 1B. Emerald Bamboo Groves (West strip & Courtyard NW / Pine corner) ---
  {
    const bambooGroup = new THREE.Group();
    bambooGroup.name = 'BambooGroves';
    foliageGroup.add(bambooGroup);

    const matBambooCulm = createToonMaterial({
      color: PALETTE.bambooGreen,
      shadeColor: PALETTE.foliageShade,
      wetness: 0.58,
      roughness: 0.32,
    });
    const matBambooNode = createToonMaterial({
      color: 0x7da878,
      shadeColor: PALETTE.foliageShade,
      wetness: 0.5,
      roughness: 0.38,
    });
    const matBambooLeafA = createToonMaterial({
      color: 0x4f8358,
      shadeColor: PALETTE.foliageShade,
      wetness: 0.64,
      roughness: 0.3,
      side: THREE.DoubleSide,
    });
    const matBambooLeafB = createToonMaterial({
      color: 0x6ea16c,
      shadeColor: PALETTE.foliageShade,
      wetness: 0.68,
      roughness: 0.28,
      side: THREE.DoubleSide,
    });

    const leafGeo = createBambooLeafGeometry(0.32, 0.052);
    const nodeRingGeo = new THREE.TorusGeometry(1.0, 0.2, 6, 10);
    nodeRingGeo.rotateX(Math.PI * 0.5);

    // West garden strip tucked cleanly inside x in [-6.86, -6.62], z in [-5.0, 1.5], y = 0.0
    // plus Courtyard NW & inner-west accent culms (y = 0.14)
    const culmSpecs = [
      // West strip north cluster
      { x: -6.82, y: ELEVATIONS.street, z: -4.45, h: 3.9, r: 0.036, leanX: 0.04, leanZ: 0.03 },
      { x: -6.66, y: ELEVATIONS.street, z: -4.15, h: 3.35, r: 0.032, leanX: -0.02, leanZ: 0.02 },
      { x: -6.86, y: ELEVATIONS.street, z: -3.65, h: 4.15, r: 0.038, leanX: 0.04, leanZ: -0.04 },
      // West strip mid cluster
      { x: -6.74, y: ELEVATIONS.street, z: -2.35, h: 3.65, r: 0.034, leanX: -0.01, leanZ: 0.04 },
      { x: -6.84, y: ELEVATIONS.street, z: -1.85, h: 3.05, r: 0.03, leanX: 0.05, leanZ: -0.02 },
      { x: -6.64, y: ELEVATIONS.street, z: -1.20, h: 3.85, r: 0.036, leanX: -0.01, leanZ: 0.03 },
      // West strip south-mid cluster
      { x: -6.82, y: ELEVATIONS.street, z: -0.15, h: 3.5, r: 0.034, leanX: 0.04, leanZ: 0.05 },
      { x: -6.65, y: ELEVATIONS.street, z: 0.42, h: 2.95, r: 0.03, leanX: -0.02, leanZ: -0.03 },
      { x: -6.84, y: ELEVATIONS.street, z: 0.98, h: 3.4, r: 0.033, leanX: 0.04, leanZ: 0.04 },
      { x: -6.62, y: ELEVATIONS.street, z: 1.38, h: 2.75, r: 0.028, leanX: -0.01, leanZ: 0.04 },
      // Courtyard NW corner (near main hall west end)
      { x: -5.92, y: ELEVATIONS.courtyard, z: -1.18, h: 2.95, r: 0.032, leanX: 0.05, leanZ: 0.04 },
      { x: -5.68, y: ELEVATIONS.courtyard, z: -0.92, h: 2.45, r: 0.028, leanX: 0.03, leanZ: 0.05 },
      { x: -6.02, y: ELEVATIONS.courtyard, z: -0.58, h: 3.2, r: 0.033, leanX: 0.06, leanZ: -0.02 },
      // Inner-west bamboo screen right beside pine & behind low wall (matches reference)
      { x: -4.98, y: ELEVATIONS.courtyard, z: 3.38, h: 2.75, r: 0.032, leanX: 0.03, leanZ: -0.03 },
      { x: -4.74, y: ELEVATIONS.courtyard, z: 3.62, h: 2.42, r: 0.028, leanX: -0.03, leanZ: -0.02 },
      { x: -4.55, y: ELEVATIONS.courtyard, z: 3.30, h: 2.92, r: 0.031, leanX: 0.04, leanZ: 0.03 },
      { x: -4.82, y: ELEVATIONS.courtyard, z: 2.95, h: 2.28, r: 0.027, leanX: -0.02, leanZ: 0.04 },
    ];

    culmSpecs.forEach((spec, idx) => {
      const culmBase = new THREE.Group();
      culmBase.position.set(spec.x, spec.y, spec.z);
      culmBase.rotation.set(spec.leanZ, rng() * Math.PI * 2, spec.leanX);
      bambooGroup.add(culmBase);

      const segs = 5;
      const segH = spec.h / segs;

      // Lower rigid segments (bottom 3)
      for (let s = 0; s < 3; s++) {
        const rBot = spec.r * (1.0 - s * 0.08);
        const rTop = spec.r * (1.0 - (s + 1) * 0.08);
        const cyl = new THREE.Mesh(
          new THREE.CylinderGeometry(rTop, rBot, segH, 7),
          matBambooCulm
        );
        cyl.position.y = (s + 0.5) * segH;
        culmBase.add(cyl);

        const ring = new THREE.Mesh(nodeRingGeo, matBambooNode);
        ring.position.y = (s + 1) * segH;
        ring.scale.setScalar(rTop * 1.16);
        ring.userData.noOutline = true;
        culmBase.add(ring);
      }

      // Upper flexible swaying tip pivot
      const tipPivot = new THREE.Group();
      tipPivot.position.y = 3 * segH;
      culmBase.add(tipPivot);

      for (let s = 3; s < segs; s++) {
        const localIdx = s - 3;
        const rBot = spec.r * (1.0 - s * 0.08);
        const rTop = spec.r * (1.0 - (s + 1) * 0.09);
        const cyl = new THREE.Mesh(
          new THREE.CylinderGeometry(rTop, rBot, segH, 7),
          matBambooCulm
        );
        cyl.position.y = (localIdx + 0.5) * segH;
        tipPivot.add(cyl);

        const ring = new THREE.Mesh(nodeRingGeo, matBambooNode);
        ring.position.y = (localIdx + 1) * segH;
        ring.scale.setScalar(rTop * 1.18);
        ring.userData.noOutline = true;
        tipPivot.add(ring);

        // Radiating slender twigs & pointed leaf fans
        const twigCount = s === segs - 1 ? 5 : 3;
        for (let t = 0; t < twigCount; t++) {
          const yaw = (t / twigCount) * Math.PI * 2 + idx * 0.9 + s * 0.6;
          const twigGroup = new THREE.Group();
          twigGroup.position.y = (localIdx + 0.65 + (t % 2) * 0.25) * segH;
          twigGroup.rotation.y = yaw;
          tipPivot.add(twigGroup);

          const leavesInFan = 4;
          for (let l = 0; l < leavesInFan; l++) {
            const leaf = new THREE.Mesh(
              leafGeo,
              (l + idx) % 2 === 0 ? matBambooLeafA : matBambooLeafB
            );
            leaf.position.set(0, 0.02 * l, 0.03);
            leaf.rotation.set(
              0.22 + (l - 1.5) * 0.14,
              (l - 1.5) * 0.42,
              (rng() - 0.5) * 0.22
            );
            const sc = 0.85 + rng() * 0.35;
            leaf.scale.setScalar(sc);
            leaf.userData.noOutline = true;
            twigGroup.add(leaf);
          }
        }
      }

      registerWind(tipPivot, 0.048, 0.056, 1.75 + (idx % 4) * 0.22, idx * 0.67);
    });

    setShadows(bambooGroup, true, true);
  }

  // --- 1C. Broad-Leaf Banana Plants (East street corner & Courtyard SE) ---
  {
    const bananaGroup = new THREE.Group();
    bananaGroup.name = 'BananaPlants';
    foliageGroup.add(bananaGroup);

    const matBananaStem = createToonMaterial({
      color: 0x3b6641,
      shadeColor: PALETTE.foliageShade,
      wetness: 0.6,
      roughness: 0.35,
    });
    const matBananaLeaf = createToonMaterial({
      color: 0x458052,
      shadeColor: PALETTE.foliageShade,
      wetness: 0.72,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.24,
      side: THREE.DoubleSide,
    });
    const matBananaLeafLight = createToonMaterial({
      color: 0x5c9c64,
      shadeColor: PALETTE.foliageShade,
      wetness: 0.74,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.22,
      side: THREE.DoubleSide,
    });
    const matPot = createToonMaterial({
      color: 0x3f5b5d,
      shadeColor: PALETTE.coolShade,
      wetness: 0.58,
      roughness: 0.38,
    });

    const leafGeoLarge = createBananaLeafGeometry(1.18, 0.40, 0.30);
    const leafGeoMed = createBananaLeafGeometry(0.88, 0.32, 0.24);

    const bananaPlacements = [
      // East corner next to vending machine & east alley entrance (matches reference)
      { x: 4.92, y: ELEVATIONS.street, z: 4.32, scale: 1.04, withPot: true, leafCount: 7 },
      { x: 5.26, y: ELEVATIONS.street, z: 3.55, scale: 0.84, withPot: false, leafCount: 6 },
      // Courtyard SE corner inside gatehouse, framing basin without overlapping it
      { x: 0.78, y: ELEVATIONS.courtyard, z: 2.82, scale: 0.86, withPot: true, leafCount: 6 },
    ];

    bananaPlacements.forEach((bp, pIdx) => {
      const plant = new THREE.Group();
      plant.position.set(bp.x, bp.y, bp.z);
      plant.scale.setScalar(bp.scale);
      bananaGroup.add(plant);

      let stemBaseY = 0;
      if (bp.withPot) {
        const pot = new THREE.Mesh(
          new THREE.CylinderGeometry(0.27, 0.21, 0.38, 12),
          matPot
        );
        pot.position.y = 0.19;
        plant.add(pot);
        addHullOutline(pot, { scale: 1.04 });

        const rim = new THREE.Mesh(
          new THREE.TorusGeometry(0.27, 0.032, 7, 14),
          matPot
        );
        rim.rotation.x = Math.PI * 0.5;
        rim.position.y = 0.38;
        plant.add(rim);
        stemBaseY = 0.32;
      } else {
        const soil = new THREE.Mesh(
          new THREE.CylinderGeometry(0.24, 0.34, 0.14, 10),
          matDarkStone
        );
        soil.position.y = 0.07;
        plant.add(soil);
        stemBaseY = 0.10;
      }

      // Layered pseudostem stalks
      for (let s = 0; s < 3; s++) {
        const a = (s / 3) * Math.PI * 2 + pIdx;
        const stalk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.075, 0.55 + s * 0.08, 8),
          matBananaStem
        );
        stalk.position.set(
          Math.cos(a) * 0.045,
          stemBaseY + 0.25 + s * 0.04,
          Math.sin(a) * 0.045
        );
        stalk.rotation.set(Math.sin(a) * 0.08, 0, -Math.cos(a) * 0.08);
        plant.add(stalk);
      }

      // Broad radiating banana leaves with gleaming water droplets
      for (let l = 0; l < bp.leafCount; l++) {
        const yaw = (l / bp.leafCount) * Math.PI * 2 + pIdx * 0.8 + (rng() - 0.5) * 0.25;
        const isUpper = l % 2 === 0;
        const leafPivot = new THREE.Group();
        leafPivot.position.set(0, stemBaseY + (isUpper ? 0.58 : 0.46), 0);
        leafPivot.rotation.set(isUpper ? -0.46 : -0.18, yaw, 0);
        plant.add(leafPivot);

        const leafMesh = new THREE.Mesh(
          isUpper ? leafGeoLarge : leafGeoMed,
          l % 3 === 0 ? matBananaLeafLight : matBananaLeaf
        );
        leafMesh.userData.noOutline = true;
        leafPivot.add(leafMesh);

        // Gleaming raindrops resting along midrib and leaf tip
        const len = isUpper ? 1.18 : 0.88;
        addRaindrop(leafPivot, 0.04, 0.16, len * 0.42, 1.1);
        addRaindrop(leafPivot, -0.05, 0.14, len * 0.68, 0.95);
        addRaindrop(leafPivot, 0.01, -0.01, len * 0.96, 1.25);

        registerWind(leafPivot, 0.055, 0.042, 1.45 + (l % 3) * 0.22, pIdx * 2.1 + l * 0.9);
      }
    });

    setShadows(bananaGroup, true, true);
  }

  // --- 1D. South-West Corner Wooden Planter Box & Companion Pot ---
  {
    const planterGroup = new THREE.Group();
    planterGroup.name = 'CornerPlanterBox';
    planterGroup.position.set(-5.22, ELEVATIONS.street, 5.88);
    foliageGroup.add(planterGroup);

    const matSoil = createToonMaterial({
      color: 0x2b221e,
      shadeColor: PALETTE.warmShade,
      wetness: 0.45,
    });
    const matShrubDark = createToonMaterial({
      color: 0x2b5e4c,
      shadeColor: PALETTE.foliageShade,
      wetness: 0.62,
      roughness: 0.35,
    });
    const matShrubLight = createToonMaterial({
      color: 0x4f8c66,
      shadeColor: PALETTE.foliageShade,
      wetness: 0.68,
      roughness: 0.3,
    });
    const matFlowerAccent = createToonMaterial({
      color: 0xd96250,
      shadeColor: PALETTE.warmShade,
      wetness: 0.5,
      emissive: 0x421810,
      emissiveIntensity: 0.25,
    });

    // Timber planter frame (1.12 x 0.42 x 0.56)
    const boxBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.06, 0.38, 0.50),
      matOldWood
    );
    boxBody.position.y = 0.21;
    planterGroup.add(boxBody);

    // Horizontal plank trim slats & corner posts
    const slatPositions = [-0.26, 0.26];
    for (const sz of slatPositions) {
      for (const sy of [0.11, 0.24, 0.35]) {
        const slat = new THREE.Mesh(
          new THREE.BoxGeometry(1.12, 0.085, 0.025),
          matWarmWood
        );
        slat.position.set(0, sy, sz);
        planterGroup.add(slat);
      }
    }
    for (const cx of [-0.54, 0.54]) {
      for (const cz of [-0.25, 0.25]) {
        const post = new THREE.Mesh(
          new THREE.BoxGeometry(0.065, 0.44, 0.065),
          matDarkWood
        );
        post.position.set(cx, 0.22, cz);
        planterGroup.add(post);
      }
    }
    addEdgeOutline(planterGroup, { threshold: 28, opacity: 0.72 });

    const soilBed = new THREE.Mesh(
      new THREE.BoxGeometry(0.98, 0.06, 0.44),
      matSoil
    );
    soilBed.position.y = 0.38;
    soilBed.userData.noOutline = true;
    planterGroup.add(soilBed);

    // Shrubs, fern fronds, tiny floral buds, and tip raindrops
    const foliagePivot = new THREE.Group();
    foliagePivot.position.y = 0.40;
    planterGroup.add(foliagePivot);

    const shrubGeo = new THREE.DodecahedronGeometry(0.16, 1);
    const shrubCoords = [
      [-0.34, 0.14, -0.04, 1.05],
      [-0.10, 0.20, 0.06, 1.18],
      [0.18, 0.16, -0.06, 1.10],
      [0.36, 0.13, 0.05, 0.92],
      [0.02, 0.14, -0.10, 0.95],
    ];
    shrubCoords.forEach(([sx, sy, sz, sc], idx) => {
      const bush = new THREE.Mesh(
        shrubGeo,
        idx % 2 === 0 ? matShrubDark : matShrubLight
      );
      bush.position.set(sx, sy, sz);
      bush.scale.set(sc * 1.1, sc * 0.86, sc);
      foliagePivot.add(bush);
    });

    // Fern fronds fanning outward with raindrops at tips
    const fernGeo = createBananaLeafGeometry(0.42, 0.11, 0.12);
    for (let f = 0; f < 10; f++) {
      const a = (f / 10) * Math.PI * 2 + 0.2;
      const frond = new THREE.Mesh(fernGeo, matShrubLight);
      frond.position.set(Math.cos(a) * 0.24, 0.08, Math.sin(a) * 0.11);
      frond.rotation.set(-0.22, a, 0);
      frond.userData.noOutline = true;
      foliagePivot.add(frond);
      addRaindrop(
        foliagePivot,
        Math.cos(a) * 0.56,
        0.14,
        Math.sin(a) * 0.42,
        0.95
      );
    }

    // Subtle warm terracotta flower accents matching reference lower-left planter
    const flowerCoords = [
      [-0.24, 0.29, 0.08],
      [-0.08, 0.35, -0.02],
      [0.14, 0.30, 0.06],
      [0.28, 0.25, -0.04],
      [-0.36, 0.24, -0.06],
    ];
    const budGeo = new THREE.SphereGeometry(0.036, 7, 6);
    for (const [fx, fy, fz] of flowerCoords) {
      const bud = new THREE.Mesh(budGeo, matFlowerAccent);
      bud.position.set(fx, fy, fz);
      bud.userData.noOutline = true;
      foliagePivot.add(bud);
    }

    registerWind(foliagePivot, 0.032, 0.036, 1.85, 1.4);

    // Companion small glazed ceramic shrub pot tucked behind planter near wall corner
    const sidePot = new THREE.Group();
    sidePot.position.set(-0.28, 0, -0.68);
    planterGroup.add(sidePot);

    const potMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.20, 0.15, 0.28, 10),
      createToonMaterial({ color: 0x3b6770, shadeColor: PALETTE.coolShade, wetness: 0.56 })
    );
    potMesh.position.y = 0.14;
    sidePot.add(potMesh);
    addHullOutline(potMesh, { scale: 1.04 });

    const potShrub = new THREE.Group();
    potShrub.position.y = 0.28;
    sidePot.add(potShrub);
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2;
      const clump = new THREE.Mesh(shrubGeo, k % 2 === 0 ? matShrubLight : matShrubDark);
      clump.position.set(Math.cos(a) * 0.08, 0.10 + (k % 2) * 0.06, Math.sin(a) * 0.08);
      clump.scale.setScalar(0.72);
      potShrub.add(clump);
    }
    addRaindrop(potShrub, 0.09, 0.24, 0.05, 1.0);
    registerWind(potShrub, 0.036, 0.032, 2.0, 2.6);

    setShadows(planterGroup, true, true);
  }

  // =========================================================================
  // 2. TRADITIONAL COURTYARD & STREET PROPS
  // =========================================================================
  const propsGroup = new THREE.Group();
  propsGroup.name = 'TraditionalProps';
  group.add(propsGroup);

  // --- 2A. Courtyard Oil-Paper Umbrella & Tea Table (ANCHORS.umbrellaTable) ---
  {
    const teaSetGroup = new THREE.Group();
    teaSetGroup.name = 'UmbrellaAndTeaTable';
    teaSetGroup.position.set(
      ANCHORS.umbrellaTable.x,
      ANCHORS.umbrellaTable.y,
      ANCHORS.umbrellaTable.z
    );
    propsGroup.add(teaSetGroup);

    // Round wooden tea table
    const tableGroup = new THREE.Group();
    teaSetGroup.add(tableGroup);

    const tableTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.48, 0.46, 0.055, 18),
      matWarmWood
    );
    tableTop.position.y = 0.66;
    tableGroup.add(tableTop);

    const tableApron = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.06, 14),
      matOldWood
    );
    tableApron.position.y = 0.605;
    tableGroup.add(tableApron);

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.028, 0.024, 0.64, 7),
        matOldWood
      );
      leg.position.set(Math.cos(a) * 0.28, 0.32, Math.sin(a) * 0.28);
      leg.rotation.set(Math.sin(a) * 0.08, 0, -Math.cos(a) * 0.08);
      tableGroup.add(leg);
    }

    // Cross stretcher bars
    const stretchA = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.03, 0.035), matDarkWood);
    stretchA.position.y = 0.20;
    tableGroup.add(stretchA);
    const stretchB = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.03, 0.56), matDarkWood);
    stretchB.position.y = 0.20;
    tableGroup.add(stretchB);

    addEdgeOutline(tableGroup, { threshold: 26, opacity: 0.72 });

    // Small ceramic teapot & two cups on table
    const matTeapot = createToonMaterial({
      color: 0x7a3a26,
      shadeColor: PALETTE.warmShade,
      wetness: 0.6,
    });
    const matCup = createToonMaterial({
      color: 0xdce4ec,
      shadeColor: PALETTE.coolShade,
      wetness: 0.7,
    });
    const tray = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.17, 0.018, 12),
      matDarkWood
    );
    tray.position.set(0.02, 0.695, -0.02);
    teaSetGroup.add(tray);

    const potBody = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), matTeapot);
    potBody.scale.set(1.0, 0.82, 1.0);
    potBody.position.set(0.0, 0.75, -0.02);
    teaSetGroup.add(potBody);

    const potLid = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), matTeapot);
    potLid.position.set(0.0, 0.81, -0.02);
    teaSetGroup.add(potLid);

    for (const [cx, cz] of [[0.11, 0.06], [-0.09, 0.08]]) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.02, 0.042, 10), matCup);
      cup.position.set(cx, 0.725, cz);
      teaSetGroup.add(cup);
    }

    // Two round wooden stools placed neatly beside table
    const stoolOffsets = [
      [-0.58, 0.02],
      [0.05, 0.60],
    ];
    for (const [sx, sz] of stoolOffsets) {
      const stool = new THREE.Group();
      stool.position.set(sx, 0, sz);
      const seat = new THREE.Mesh(
        new THREE.CylinderGeometry(0.17, 0.16, 0.045, 12),
        matWarmWood
      );
      seat.position.y = 0.42;
      stool.add(seat);
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const sLeg = new THREE.Mesh(
          new THREE.CylinderGeometry(0.02, 0.018, 0.41, 6),
          matOldWood
        );
        sLeg.position.set(Math.cos(a) * 0.10, 0.205, Math.sin(a) * 0.10);
        stool.add(sLeg);
      }
      addEdgeOutline(stool, { threshold: 28, opacity: 0.68 });
      teaSetGroup.add(stool);
    }

    // Large painted oil-paper umbrella tilted beside table
    // Positioned so canopy (r = 0.94) clears courtyardVat drip path at (-2.6, 2.2)
    const umbrellaPivot = new THREE.Group();
    umbrellaPivot.position.set(-0.34, 0, -0.22);
    teaSetGroup.add(umbrellaPivot);

    // Stone umbrella base block
    const umbBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.22, 0.18, 10),
      matDarkStone
    );
    umbBase.position.y = 0.09;
    umbrellaPivot.add(umbBase);
    addEdgeOutline(umbBase, { threshold: 26, opacity: 0.7 });

    const tiltedShaft = new THREE.Group();
    tiltedShaft.position.y = 0.16;
    tiltedShaft.rotation.set(0.08, 0, -0.14);
    umbrellaPivot.add(tiltedShaft);

    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.028, 1.80, 8),
      matDarkWood
    );
    pole.position.y = 0.90;
    tiltedShaft.add(pole);

    // Umbrella runner & bamboo stretcher ribs
    const runner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.046, 0.046, 0.09, 10),
      matWarmWood
    );
    runner.position.y = 1.32;
    tiltedShaft.add(runner);

    for (let r = 0; r < 12; r++) {
      const a = (r / 12) * Math.PI * 2;
      const rib = new THREE.Mesh(
        new THREE.CylinderGeometry(0.006, 0.006, 0.48, 5),
        matWarmWood
      );
      rib.position.set(Math.cos(a) * 0.20, 1.46, Math.sin(a) * 0.20);
      rib.rotation.set(0, -a, Math.PI * 0.34);
      rib.userData.noOutline = true;
      tiltedShaft.add(rib);
    }

    // Arched multi-petal canopy ordered rim -> apex so LatheGeometry outward normals point upward
    const umbProfile = [
      new THREE.Vector2(0.94, 0.0),
      new THREE.Vector2(0.80, 0.10),
      new THREE.Vector2(0.54, 0.22),
      new THREE.Vector2(0.24, 0.31),
      new THREE.Vector2(0.0, 0.34),
    ];
    const canopyGeo = new THREE.LatheGeometry(umbProfile, 24);
    const posAttr = canopyGeo.attributes.position;
    const uvAttr = canopyGeo.attributes.uv;
    for (let i = 0; i < posAttr.count; i++) {
      const px = posAttr.getX(i);
      const pz = posAttr.getZ(i);
      uvAttr.setXY(i, 0.5 + (px / 0.94) * 0.48, 0.5 + (pz / 0.94) * 0.48);
    }
    uvAttr.needsUpdate = true;

    const umbTex = createUmbrellaCanvasTexture();
    const matUmbrella = createToonMaterial({
      color: umbTex ? 0xffffff : PALETTE.umbrellaRed,
      map: umbTex,
      shadeColor: PALETTE.warmShade,
      emissive: 0x5c1d12,
      emissiveIntensity: 0.28,
      wetness: 0.75,
      wetSpecColor: PALETTE.wetSpecWarm,
      roughness: 0.2,
      side: THREE.DoubleSide,
    });

    const canopy = new THREE.Mesh(canopyGeo, matUmbrella);
    canopy.name = 'OilPaperUmbrellaCanopy';
    canopy.position.y = 1.48;
    canopy.userData.noOutline = true;
    tiltedShaft.add(canopy);

    // Dark-wood rim torus binding the canopy edge cleanly without a BackSide hull cover
    const canopyRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.94, 0.012, 8, 32),
      matDarkWood
    );
    canopyRim.rotation.x = Math.PI * 0.5;
    canopyRim.userData.noOutline = true;
    canopy.add(canopyRim);

    // Lacquered finial cap at umbrella apex
    const finial = new THREE.Mesh(
      new THREE.ConeGeometry(0.055, 0.11, 10),
      matDarkWood
    );
    finial.position.y = 1.86;
    tiltedShaft.add(finial);

    setShadows(teaSetGroup, true, true);
  }

  // --- 2B. Courtyard Ceramic Vat (ANCHORS.courtyardVat), Barrels & Low Wood Fence ---
  {
    // Ceramic Vat positioned precisely to catch EAVE_DRIP_POINTS[1] (vat_center Y=0.72)
    const vatGroup = new THREE.Group();
    vatGroup.name = 'CourtyardCeramicVat';
    vatGroup.position.set(
      ANCHORS.courtyardVat.x,
      ANCHORS.courtyardVat.y,
      ANCHORS.courtyardVat.z
    );
    propsGroup.add(vatGroup);

    // Lathe profile (bottom at local y=0 -> world 0.14; rim at local y=0.64 -> world 0.78)
    const vatProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.25, 0.0),
      new THREE.Vector2(0.35, 0.16),
      new THREE.Vector2(0.41, 0.36),
      new THREE.Vector2(0.37, 0.55),
      new THREE.Vector2(0.40, 0.61),
      new THREE.Vector2(0.39, 0.64),
      new THREE.Vector2(0.34, 0.64),
      new THREE.Vector2(0.325, 0.56),
      new THREE.Vector2(0.33, 0.22),
      new THREE.Vector2(0.20, 0.08),
      new THREE.Vector2(0.0, 0.08),
    ];
    const vatGeo = new THREE.LatheGeometry(vatProfile, 24);
    const matCeramicVat = createToonMaterial({
      color: PALETTE.ceramicVat,
      shadeColor: PALETTE.warmShade,
      wetness: 0.64,
      wetSpecColor: PALETTE.wetSpecWarm,
      roughness: 0.28,
    });
    const vatMesh = new THREE.Mesh(vatGeo, matCeramicVat);
    vatGroup.add(vatMesh);
    addHullOutline(vatMesh, { scale: 1.032 });

    // Concentric rippling water surface aligned precisely to world Y = 0.72 (local y = 0.58)
    const vatWaterMat = createWaterRippleMaterial({
      color: 0x163d54,
      glowColor: 0x6ce8ff,
      opacity: 0.88,
      isStream: false,
    });
    const vatWaterMesh = new THREE.Mesh(
      new THREE.CircleGeometry(0.332, 28),
      vatWaterMat
    );
    vatWaterMesh.rotation.x = -Math.PI * 0.5;
    vatWaterMesh.position.y = 0.72 - ANCHORS.courtyardVat.y; // exact world Y = 0.72
    vatWaterMesh.userData.noOutline = true;
    vatGroup.add(vatWaterMesh);
    waterMaterials.push(vatWaterMat);

    // Subtle wooden water ladle resting across vat edge
    const ladleHandle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.42, 6),
      matWarmWood
    );
    ladleHandle.rotation.set(0, 0.45, Math.PI * 0.46);
    ladleHandle.position.set(0.16, 0.66, -0.18);
    vatGroup.add(ladleHandle);

    setShadows(vatGroup, true, true);

    // Helper for weathered oak barrels with iron hoops
    function createOldBarrel(radius, height) {
      const barrel = new THREE.Group();
      const profile = [
        new THREE.Vector2(radius * 0.84, 0),
        new THREE.Vector2(radius, height * 0.48),
        new THREE.Vector2(radius * 0.86, height),
      ];
      const body = new THREE.Mesh(new THREE.LatheGeometry(profile, 14), matOldWood);
      barrel.add(body);

      const lid = new THREE.Mesh(
        new THREE.CircleGeometry(radius * 0.83, 14),
        matDarkWood
      );
      lid.rotation.x = -Math.PI * 0.5;
      lid.position.y = height - 0.025;
      barrel.add(lid);

      for (const frac of [0.22, 0.78]) {
        const rHoop = radius * (0.93 + (frac === 0.22 ? 0.02 : 0.01));
        const hoop = new THREE.Mesh(
          new THREE.TorusGeometry(rHoop, 0.015, 6, 16),
          matDarkMetal
        );
        hoop.rotation.x = Math.PI * 0.5;
        hoop.position.y = height * frac;
        barrel.add(hoop);
      }

      addEdgeOutline(barrel, { threshold: 30, opacity: 0.7 });
      return setShadows(barrel, true, true);
    }

    // Courtyard oak barrel near tea table / vat
    const courtyardBarrel = createOldBarrel(0.24, 0.54);
    courtyardBarrel.name = 'CourtyardOldBarrel';
    courtyardBarrel.position.set(-2.92, ELEVATIONS.courtyard, 1.32);
    propsGroup.add(courtyardBarrel);

    // Street-side small wooden bucket/barrel beside east wing & holo sign (matches reference)
    const streetBarrel = createOldBarrel(0.19, 0.38);
    streetBarrel.name = 'StreetCornerBucket';
    streetBarrel.position.set(2.86, ELEVATIONS.street, 4.22);
    propsGroup.add(streetBarrel);

    // Low traditional wooden garden fence lining west courtyard edge
    const fenceGroup = new THREE.Group();
    fenceGroup.name = 'LowWoodFence';
    fenceGroup.position.set(-5.78, ELEVATIONS.courtyard, 0.42);
    propsGroup.add(fenceGroup);

    const fenceLen = 2.65;
    const picketCount = 12;
    for (let i = 0; i < picketCount; i++) {
      const zOff = -fenceLen * 0.5 + (i / (picketCount - 1)) * fenceLen;
      const picket = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.54 + (i % 2) * 0.04, 0.09),
        matOldWood
      );
      picket.position.set(0, 0.27, zOff);
      fenceGroup.add(picket);
    }
    for (const railY of [0.16, 0.42]) {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 0.055, fenceLen + 0.08),
        matDarkWood
      );
      rail.position.set(0.03, railY, 0);
      fenceGroup.add(rail);
    }
    addEdgeOutline(fenceGroup, { threshold: 28, opacity: 0.7 });
    setShadows(fenceGroup, true, true);
  }

  // --- 2C. Pair of Sculpted Guardian Stone Lions / Drum Stones at Gatehouse ---
  {
    function createGuardianLion(mirrorSign = 1) {
      const lion = new THREE.Group();

      // Stepped traditional Sumeru plinth
      const plinthBot = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.50), matStone);
      plinthBot.position.y = 0.07;
      lion.add(plinthBot);

      const plinthWaist = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.42), matDarkStone);
      plinthWaist.position.y = 0.20;
      lion.add(plinthWaist);

      const plinthTop = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.08, 0.48), matStone);
      plinthTop.position.y = 0.30;
      lion.add(plinthTop);
      addEdgeOutline(lion, { threshold: 28, opacity: 0.72 });

      // Organic sculpted guardian lion body with BackSide hull outline
      const statueGroup = new THREE.Group();
      statueGroup.position.y = 0.34;
      lion.add(statueGroup);

      // Haunches & seated torso
      const haunch = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), matStone);
      haunch.scale.set(1.0, 0.9, 1.25);
      haunch.position.set(0, 0.12, -0.05);
      statueGroup.add(haunch);

      const chest = new THREE.Mesh(new THREE.SphereGeometry(0.145, 12, 10), matStone);
      chest.scale.set(1.02, 1.15, 0.96);
      chest.position.set(0, 0.25, 0.05);
      statueGroup.add(chest);

      // Head & broad muzzle
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), matStone);
      head.position.set(0, 0.44, 0.08);
      statueGroup.add(head);

      const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.08, 0.10), matStone);
      muzzle.position.set(0, 0.41, 0.18);
      statueGroup.add(muzzle);

      // Curly mane beads around head
      const maneGeo = new THREE.SphereGeometry(0.038, 8, 6);
      for (let m = 0; m < 8; m++) {
        const a = (m / 8) * Math.PI * 2;
        const curl = new THREE.Mesh(maneGeo, matStone);
        curl.position.set(
          Math.cos(a) * 0.115,
          0.44 + Math.sin(a) * 0.105,
          0.04
        );
        statueGroup.add(curl);
      }

      // Forelegs & embroidered stone orb under inner paw
      for (const side of [-1, 1]) {
        const leg = new THREE.Mesh(
          new THREE.CylinderGeometry(0.04, 0.045, 0.24, 8),
          matStone
        );
        leg.position.set(side * 0.095, 0.12, 0.11);
        statueGroup.add(leg);
      }

      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), matDarkStone);
      orb.position.set(mirrorSign * 0.08, 0.055, 0.16);
      statueGroup.add(orb);

      // Curled stone tail against back
      const tail = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.026, 6, 10, Math.PI * 1.3), matStone);
      tail.position.set(0, 0.20, -0.17);
      tail.rotation.y = Math.PI * 0.5;
      statueGroup.add(tail);

      addHullOutline(statueGroup, { scale: 1.04 });
      return setShadows(lion, true, true);
    }

    const leftLion = createGuardianLion(1);
    leftLion.name = 'GatehouseLionWest';
    leftLion.position.set(
      ANCHORS.gatehouseCenter.x - 1.18,
      ELEVATIONS.street,
      ANCHORS.gatehouseCenter.z + 0.48
    );
    propsGroup.add(leftLion);

    const rightLion = createGuardianLion(-1);
    rightLion.name = 'GatehouseLionEast';
    rightLion.position.set(
      ANCHORS.gatehouseCenter.x + 1.18,
      ELEVATIONS.street,
      ANCHORS.gatehouseCenter.z + 0.48
    );
    propsGroup.add(rightLion);
  }

  // --- 2D. Old Wooden Street Bench under South Low Wall Lattice Window ---
  {
    const bench = new THREE.Group();
    bench.name = 'StreetWoodenBench';
    bench.position.set(
      ANCHORS.streetBench.x,
      ANCHORS.streetBench.y,
      ANCHORS.streetBench.z
    );
    propsGroup.add(bench);

    // Three damp weathered seat planks
    for (const pz of [-0.13, 0.0, 0.13]) {
      const plank = new THREE.Mesh(
        new THREE.BoxGeometry(1.62, 0.05, 0.115),
        matWarmWood
      );
      plank.position.set(0, 0.43, pz);
      bench.add(plank);
    }

    // Apron stretcher rail
    const apron = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.065, 0.22),
      matDarkWood
    );
    apron.position.y = 0.37;
    bench.add(apron);

    // Splayed legs & crossbars at both ends
    for (const lx of [-0.64, 0.64]) {
      for (const lz of [-0.14, 0.14]) {
        const leg = new THREE.Mesh(
          new THREE.BoxGeometry(0.065, 0.42, 0.065),
          matOldWood
        );
        leg.position.set(lx, 0.21, lz);
        leg.rotation.x = lz > 0 ? -0.10 : 0.10;
        bench.add(leg);
      }
      const brace = new THREE.Mesh(
        new THREE.BoxGeometry(0.055, 0.05, 0.32),
        matDarkWood
      );
      brace.position.set(lx, 0.16, 0);
      bench.add(brace);
    }

    addEdgeOutline(bench, { threshold: 26, opacity: 0.74 });
    setShadows(bench, true, true);
  }

  // --- 2E. Hanging Red Lantern Cluster (6 Lanterns: Gatehouse, Main Hall, East Wing) ---
  {
    const lanternGroup = new THREE.Group();
    lanternGroup.name = 'RedLanterns';
    propsGroup.add(lanternGroup);

    const matGoldCap = createToonMaterial({
      color: 0xd9a13b,
      shadeColor: PALETTE.warmShade,
      wetness: 0.55,
      emissive: 0x452806,
      emissiveIntensity: 0.3,
    });
    const matTassel = createToonMaterial({
      color: 0xcc2b1f,
      shadeColor: PALETTE.warmShade,
      wetness: 0.3,
    });
    const matCord = createToonMaterial({
      color: 0x1d171c,
      shadeColor: PALETTE.coolShade,
    });

    const lanternSpecs = [
      // Gatehouse eaves (2)
      { name: 'LanternGateWest', x: -0.92, y: ZONES.southWall.gatehouse.eaveY - 0.02, z: 4.64, scale: 0.86 },
      { name: 'LanternGateEast', x: 1.12, y: ZONES.southWall.gatehouse.eaveY - 0.02, z: 4.64, scale: 0.86 },
      // Main hall corridor eaves (2)
      { name: 'LanternMainWest', x: -3.95, y: ZONES.mainHall.eaveY - 0.04, z: -1.42, scale: 1.05 },
      { name: 'LanternMainEast', x: 0.22, y: ZONES.mainHall.eaveY - 0.04, z: -1.42, scale: 1.14 },
      // East wing street canopy eaves (2)
      { name: 'LanternEastSouth', x: 2.38, y: ZONES.eastWing.eaveY - 0.04, z: 3.16, scale: 0.98 },
      { name: 'LanternEastCorner', x: 4.92, y: ZONES.eastWing.eaveY - 0.04, z: 2.86, scale: 1.06 },
    ];

    const bodyGeo = new THREE.SphereGeometry(0.18, 14, 12);

    lanternSpecs.forEach((ls, idx) => {
      const swayPivot = new THREE.Group();
      swayPivot.name = ls.name;
      swayPivot.position.set(ls.x, ls.y, ls.z);
      swayPivot.scale.setScalar(ls.scale);
      lanternGroup.add(swayPivot);

      // Suspension cord
      const cord = new THREE.Mesh(
        new THREE.CylinderGeometry(0.009, 0.009, 0.24, 6),
        matCord
      );
      cord.position.y = -0.12;
      cord.userData.noOutline = true;
      swayPivot.add(cord);

      // Gold top & bottom caps
      const topCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.115, 0.05, 12),
        matGoldCap
      );
      topCap.position.y = -0.25;
      swayPivot.add(topCap);

      const botCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.105, 0.075, 0.048, 12),
        matGoldCap
      );
      botCap.position.y = -0.57;
      swayPivot.add(botCap);

      // Glowing vermilion round lantern body (emissiveIntensity: 1.4)
      const matBody = createToonMaterial({
        color: PALETTE.lanternRed,
        shadeColor: PALETTE.warmShade,
        emissive: PALETTE.lanternGlow,
        emissiveIntensity: 1.4,
        wetness: 0.35,
      });
      const body = new THREE.Mesh(bodyGeo, matBody);
      body.scale.set(1.0, 0.94, 1.0);
      body.position.y = -0.41;
      swayPivot.add(body);
      addHullOutline(body, { scale: 1.04 });

      // Decorative vertical silk ribs
      for (let r = 0; r < 6; r++) {
        const rib = new THREE.Mesh(
          new THREE.TorusGeometry(0.175, 0.007, 5, 16),
          matDarkWood
        );
        rib.position.y = -0.41;
        rib.rotation.y = (r / 6) * Math.PI;
        rib.scale.set(1.0, 0.95, 1.0);
        rib.userData.noOutline = true;
        swayPivot.add(rib);
      }

      // Soft radial-gradient glow sprite (no hard geometric sphere silhouette)
      const lanternGlowTex = createLanternGlowTexture();
      const glowMat = new THREE.SpriteMaterial({
        map: lanternGlowTex,
        color: PALETTE.lanternGlow,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const glowSprite = new THREE.Sprite(glowMat);
      glowSprite.position.y = -0.41;
      glowSprite.scale.set(0.76, 0.76, 1.0);
      glowSprite.userData.noOutline = true;
      swayPivot.add(glowSprite);

      // Red silk tassel
      const tasselKnot = new THREE.Mesh(
        new THREE.SphereGeometry(0.025, 8, 6),
        matGoldCap
      );
      tasselKnot.position.y = -0.61;
      swayPivot.add(tasselKnot);

      const tassel = new THREE.Mesh(
        new THREE.ConeGeometry(0.036, 0.18, 8),
        matTassel
      );
      tassel.position.y = -0.71;
      tassel.userData.noOutline = true;
      swayPivot.add(tassel);

      lanternEntries.push({
        pivot: swayPivot,
        bodyMat: matBody,
        glowMat,
        baseEmissive: 1.4,
        phase: idx * 1.15,
        speed: 1.35 + (idx % 3) * 0.22,
      });
    });
  }

  // =========================================================================
  // 3. CYBERPUNK NEON, HOLOGRAMS, VENDING, POLES, WIRES, CAMERA & DRONE
  // =========================================================================
  const cyberGroup = new THREE.Group();
  cyberGroup.name = 'CyberpunkFacilities';
  group.add(cyberGroup);

  // --- 3A. Restrained Architectural Neon Trim Strips (emissiveIntensity: 1.35, noOutline) ---
  {
    const neonGroup = new THREE.Group();
    neonGroup.name = 'ArchitecturalNeonStrips';
    cyberGroup.add(neonGroup);

    function addNeonSegment(p1, p2, color, radius = 0.019, phaseOffset = 0) {
      const start = new THREE.Vector3(...p1);
      const end = new THREE.Vector3(...p2);
      const dir = end.clone().sub(start);
      const len = dir.length();
      if (len < 0.01) return;

      const mat = createToonMaterial({
        color,
        emissive: color,
        emissiveIntensity: 1.35,
        wetness: 0.0,
      });
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, len, 6),
        mat
      );
      mesh.position.copy(start).addScaledVector(dir, 0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      mesh.userData.noOutline = true;
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      neonGroup.add(mesh);

      neonStripEntries.push({
        material: mat,
        baseIntensity: 1.35,
        phase: phaseOffset,
        speed: 1.55 + (neonStripEntries.length % 4) * 0.28,
      });
    }

    // North main hall front eave neon trim (cyan core + violet accent ends)
    const mhY = ZONES.mainHall.eaveY - 0.02;
    addNeonSegment([-6.15, mhY, -1.26], [-4.45, mhY, -1.26], PALETTE.neonViolet, 0.018, 0.2);
    addNeonSegment([-4.35, mhY, -1.26], [0.25, mhY, -1.26], PALETTE.neonCyan, 0.021, 0.9);
    addNeonSegment([0.35, mhY, -1.26], [1.45, mhY, -1.26], PALETTE.neonMagenta, 0.018, 1.7);

    // East wing eaves (west courtyard face, south street face, east alley face)
    const ewY = ZONES.eastWing.eaveY - 0.02;
    addNeonSegment([0.98, ewY, -1.15], [0.98, ewY, 2.88], PALETTE.neonCyan, 0.019, 2.3);
    addNeonSegment([1.12, ewY, 3.12], [3.15, ewY, 3.12], PALETTE.neonMagenta, 0.021, 3.1);
    addNeonSegment([3.25, ewY, 3.12], [4.98, ewY, 3.12], PALETTE.neonCyan, 0.021, 3.8);
    addNeonSegment([5.02, ewY, 2.98], [5.02, ewY, -1.65], PALETTE.neonCyan, 0.019, 4.4);
    addNeonSegment([5.02, ewY, -1.78], [5.02, ewY, -5.55], PALETTE.neonViolet, 0.018, 5.1);

    // South low wall cap trim
    const lowWallY = ZONES.southWall.westLowWall.topY + 0.02;
    addNeonSegment([-6.28, lowWallY, 4.54], [-1.36, lowWallY, 4.54], PALETTE.neonCyan, 0.014, 1.3);

    // South low wall lattice window glowing frame accent (above street bench)
    const winX0 = -3.72;
    const winX1 = -2.68;
    const winY0 = 0.64;
    const winY1 = 1.18;
    const winZ = 4.56;
    addNeonSegment([winX0, winY1, winZ], [winX1, winY1, winZ], PALETTE.neonCyan, 0.012, 2.7);
    addNeonSegment([winX0, winY0, winZ], [winX1, winY0, winZ], PALETTE.neonViolet, 0.012, 3.0);

    // Gatehouse eave front edge & inner pillar vertical accents
    const ghY = ZONES.southWall.gatehouse.eaveY - 0.02;
    addNeonSegment([-1.25, ghY, 4.78], [1.45, ghY, 4.78], PALETTE.neonCyan, 0.017, 0.6);
    addNeonSegment([-0.84, 0.34, 4.56], [-0.84, 1.92, 4.56], PALETTE.neonViolet, 0.013, 2.0);
    addNeonSegment([1.04, 0.34, 4.56], [1.04, 1.92, 4.56], PALETTE.neonViolet, 0.013, 2.4);

    // Subtle stone entrance step guide strips
    addNeonSegment([-0.88, 0.07, 4.16], [-0.88, 0.07, 4.72], PALETTE.neonCyan, 0.012, 4.0);
    addNeonSegment([1.08, 0.07, 4.16], [1.08, 0.07, 4.72], PALETTE.neonCyan, 0.012, 4.5);
  }

  // --- 3B. "听雨巷" Blue-Violet Floating Holographic Alley Sign (ANCHORS.holoAlleySign) ---
  {
    const signGroup = new THREE.Group();
    signGroup.name = 'HoloAlleySign';
    // Anchor base directly beneath ANCHORS.holoAlleySign (2.1, 2.65, 4.6)
    signGroup.position.set(ANCHORS.holoAlleySign.x, ELEVATIONS.street, ANCHORS.holoAlleySign.z);
    cyberGroup.add(signGroup);

    // Ground pedestal & slim cyber stanchion rising past anchor height
    const basePlinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.24, 0.14, 8),
      matDarkMetal
    );
    basePlinth.position.y = 0.07;
    signGroup.add(basePlinth);

    const polePost = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.052, 3.06, 8),
      matDarkMetal
    );
    polePost.position.set(-0.42, 1.53, 0);
    signGroup.add(polePost);

    // Top & bottom projector brackets framing the floating sign around y = 2.15..2.65
    const topArm = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.06, 0.09), matLightMetal);
    topArm.position.set(0.0, 2.98, 0);
    signGroup.add(topArm);

    const botArm = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.055, 0.08), matLightMetal);
    botArm.position.set(-0.02, 1.24, 0);
    signGroup.add(botArm);

    addEdgeOutline(signGroup, { threshold: 26, opacity: 0.72 });

    // Glowing holographic sign core centered near ANCHORS.holoAlleySign (slight angle toward hero view)
    const holoPanelPivot = new THREE.Group();
    holoPanelPivot.position.set(0.02, 2.12, 0.0);
    holoPanelPivot.rotation.y = 0.22;
    signGroup.add(holoPanelPivot);

    const holoSignMat = createHologramMaterial({
      map: textures.holoAlleySign || null,
      color: PALETTE.neonCyan,
      accentColor: PALETTE.neonMagenta,
      opacity: 0.90,
    });
    hologramMaterials.push(holoSignMat);

    // Double-sided vertical holographic panel (0.76 x 1.54)
    const signPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.76, 1.54),
      holoSignMat
    );
    signPlane.userData.noOutline = true;
    holoPanelPivot.add(signPlane);

    // Thin glowing neon outer frame tubes around hologram
    const frameNeonMat = createToonMaterial({
      color: PALETTE.neonCyan,
      emissive: PALETTE.neonCyan,
      emissiveIntensity: 1.4,
      wetness: 0,
    });
    const frameAccentMat = createToonMaterial({
      color: PALETTE.neonMagenta,
      emissive: PALETTE.neonMagenta,
      emissiveIntensity: 1.35,
      wetness: 0,
    });
    neonStripEntries.push(
      { material: frameNeonMat, baseIntensity: 1.4, phase: 0.4, speed: 1.8 },
      { material: frameAccentMat, baseIntensity: 1.35, phase: 2.2, speed: 2.0 }
    );

    const sideFrameGeo = new THREE.BoxGeometry(0.022, 1.58, 0.022);
    for (const fx of [-0.40, 0.40]) {
      const bar = new THREE.Mesh(sideFrameGeo, frameNeonMat);
      bar.position.x = fx;
      bar.userData.noOutline = true;
      holoPanelPivot.add(bar);
    }
    const horizFrameGeo = new THREE.BoxGeometry(0.82, 0.022, 0.022);
    for (const fy of [-0.79, 0.79]) {
      const bar = new THREE.Mesh(horizFrameGeo, frameAccentMat);
      bar.position.y = fy;
      bar.userData.noOutline = true;
      holoPanelPivot.add(bar);
    }

    // Subtle floating mini telemetry sub-tag hovering at ANCHORS.holoAlleySign height
    const miniTagTex = createCyberBadgeTexture('茶寮入口', 'SECTOR 09 // RAIN', '#C44DFF');
    const miniTagMat = createHologramMaterial({
      map: miniTagTex,
      color: PALETTE.neonMagenta,
      accentColor: PALETTE.neonCyan,
      opacity: 0.78,
    });
    hologramMaterials.push(miniTagMat);

    const miniTag = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.20), miniTagMat);
    miniTag.position.set(0.62, -0.56, 0.14);
    miniTag.userData.noOutline = true;
    holoPanelPivot.add(miniTag);
    floatingDecoItems.push({
      mesh: miniTag,
      baseY: -0.56,
      amp: 0.035,
      speed: 2.1,
      phase: 0.5,
    });
  }

  // --- 3C. East Alley Transparent Holographic Screen (ANCHORS.alleyHoloScreen) ---
  {
    const screenGroup = new THREE.Group();
    screenGroup.name = 'AlleyHoloScreen';
    screenGroup.position.set(
      ANCHORS.alleyHoloScreen.x,
      ANCHORS.alleyHoloScreen.y,
      ANCHORS.alleyHoloScreen.z
    );
    screenGroup.rotation.y = Math.PI * 0.36;
    cyberGroup.add(screenGroup);

    // Ground projector housing
    const projBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.24, 0.18, 0.28),
      matDarkMetal
    );
    projBase.position.y = 0.09;
    screenGroup.add(projBase);

    for (const sx of [-0.56, 0.56]) {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.24, 0.32), matLightMetal);
      cap.position.set(sx, 0.12, 0);
      screenGroup.add(cap);
    }
    addEdgeOutline(screenGroup, { threshold: 26, opacity: 0.72 });

    // Glowing projector emitter strip
    const emitterMat = createToonMaterial({
      color: PALETTE.neonCyan,
      emissive: PALETTE.neonCyan,
      emissiveIntensity: 1.5,
      wetness: 0,
    });
    const emitterSlot = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.03, 0.08), emitterMat);
    emitterSlot.position.y = 0.19;
    emitterSlot.userData.noOutline = true;
    screenGroup.add(emitterSlot);
    neonStripEntries.push({ material: emitterMat, baseIntensity: 1.5, phase: 1.6, speed: 1.9 });

    // Translucent cyan-violet holographic divider screen
    const screenMat = createHologramMaterial({
      map: textures.holoScreen || null,
      color: PALETTE.neonCyan,
      accentColor: PALETTE.neonViolet,
      opacity: 0.80,
    });
    hologramMaterials.push(screenMat);

    const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.20, 1.84), screenMat);
    screenMesh.position.y = 1.20;
    screenMesh.userData.noOutline = true;
    screenGroup.add(screenMesh);

    // Faint vertical projection beam plane beneath screen
    const beamMat = new THREE.MeshBasicMaterial({
      color: PALETTE.neonCyan,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 0.24), beamMat);
    beam.position.y = 0.29;
    beam.userData.noOutline = true;
    screenGroup.add(beam);

    setShadows(screenGroup, true, true);
  }

  // --- 3D. Street Corner Blue Glowing Vending Machine (ANCHORS.vendingMachine) ---
  {
    const vmGroup = new THREE.Group();
    vmGroup.name = 'StreetVendingMachine';
    vmGroup.position.set(
      ANCHORS.vendingMachine.x,
      ANCHORS.vendingMachine.y,
      ANCHORS.vendingMachine.z
    );
    cyberGroup.add(vmGroup);

    const vmW = 1.06;
    const vmH = 1.84;
    const vmD = 0.66;

    const matVmBody = createToonMaterial({
      color: PALETTE.vendingBlue,
      shadeColor: PALETTE.coolShade,
      wetness: 0.58,
      roughness: 0.3,
    });

    // Main blue casing
    const casing = new THREE.Mesh(new THREE.BoxGeometry(vmW, vmH, vmD), matVmBody);
    casing.position.y = vmH * 0.5 + 0.06;
    vmGroup.add(casing);

    // 4 dark sturdy rubber feet
    for (const fx of [-0.44, 0.44]) {
      for (const fz of [-0.24, 0.24]) {
        const foot = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.05, 0.06, 8),
          matDarkMetal
        );
        foot.position.set(fx, 0.03, fz);
        vmGroup.add(foot);
      }
    }

    // Top protective rain hood & subtle cooling unit
    const rainHood = new THREE.Mesh(
      new THREE.BoxGeometry(vmW + 0.06, 0.05, vmD + 0.08),
      matDarkMetal
    );
    rainHood.position.set(0, vmH + 0.085, 0.02);
    vmGroup.add(rainHood);

    addEdgeOutline(vmGroup, { threshold: 26, opacity: 0.76 });

    // Glowing front showcase panel using textures.vendingFront (emissiveIntensity: 1.25)
    const matVmFront = createToonMaterial({
      color: 0xffffff,
      map: textures.vendingFront || null,
      emissive: 0xdff6ff,
      emissiveMap: textures.vendingFront || null,
      emissiveIntensity: 1.25,
      wetness: 0.45,
      roughness: 0.2,
    });
    const frontFace = new THREE.Mesh(
      new THREE.PlaneGeometry(vmW - 0.04, vmH - 0.04),
      matVmFront
    );
    frontFace.position.set(0, vmH * 0.5 + 0.06, vmD * 0.5 + 0.008);
    frontFace.userData.noOutline = true;
    vmGroup.add(frontFace);

    // Side cyber stickers on +X and -X walls
    const stickerConfigs = [
      { x: vmW * 0.5 + 0.006, y: 1.32, z: 0.05, w: 0.34, h: 0.48, rotY: Math.PI * 0.5, tex: textures.cyberPosterA },
      { x: vmW * 0.5 + 0.006, y: 0.78, z: -0.06, w: 0.24, h: 0.16, rotY: Math.PI * 0.5, tex: textures.neonPriceBoard },
      { x: -vmW * 0.5 - 0.006, y: 1.24, z: 0.02, w: 0.32, h: 0.46, rotY: -Math.PI * 0.5, tex: textures.cyberPosterB },
    ];
    for (const st of stickerConfigs) {
      if (!st.tex) continue;
      const stMat = createToonMaterial({
        color: 0xffffff,
        map: st.tex,
        emissive: 0x88b8d8,
        emissiveMap: st.tex,
        emissiveIntensity: 0.35,
        wetness: 0.45,
      });
      const stMesh = new THREE.Mesh(new THREE.PlaneGeometry(st.w, st.h), stMat);
      stMesh.position.set(st.x, st.y, st.z);
      stMesh.rotation.y = st.rotY;
      stMesh.userData.noOutline = true;
      vmGroup.add(stMesh);
    }

    // Top tiny glowing status LEDs
    const ledCyanMat = createToonMaterial({
      color: PALETTE.neonCyan,
      emissive: PALETTE.neonCyan,
      emissiveIntensity: 1.6,
      wetness: 0,
    });
    const ledWarmMat = createToonMaterial({
      color: PALETTE.warmGold,
      emissive: PALETTE.warmGold,
      emissiveIntensity: 1.5,
      wetness: 0,
    });
    const ledA = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.032, 0.03), ledCyanMat);
    ledA.position.set(-0.34, vmH + 0.125, vmD * 0.5 - 0.02);
    ledA.userData.noOutline = true;
    vmGroup.add(ledA);

    const ledB = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.032, 0.03), ledWarmMat);
    ledB.position.set(-0.18, vmH + 0.125, vmD * 0.5 - 0.02);
    ledB.userData.noOutline = true;
    vmGroup.add(ledB);

    neonStripEntries.push({ material: ledCyanMat, baseIntensity: 1.6, phase: 0.8, speed: 2.2 });
    beaconMaterials.push({ material: ledWarmMat, phase: 1.2, speed: 1.9, min: 0.45, max: 1.75 });

    setShadows(vmGroup, true, true);
  }

  // --- 3E. Wall Glowing Circuits/Runes, Cyber Posters, Stickers & Wall Signs ---
  {
    const wallCyberGroup = new THREE.Group();
    wallCyberGroup.name = 'WallCyberDecals';
    cyberGroup.add(wallCyberGroup);

    const eastWallX = ZONES.eastWing.maxX + 0.022; // Flush outside east wing wall (x = 4.822)

    // Glowing circuit traces & digital talisman runes on east wing alley wall
    if (textures.circuitRunes) {
      const matRunes = createToonMaterial({
        color: 0xffffff,
        map: textures.circuitRunes,
        emissive: 0xffffff,
        emissiveMap: textures.circuitRunes,
        emissiveIntensity: 1.2,
        transparent: true,
        depthWrite: false,
        wetness: 0,
      });
      neonStripEntries.push({ material: matRunes, baseIntensity: 1.2, phase: 2.8, speed: 1.4 });

      for (const [rz, ry, rw, rh] of [
        [0.15, 1.55, 1.55, 1.55],
        [-2.75, 1.65, 1.75, 1.60],
      ]) {
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(rw, rh), matRunes);
        panel.position.set(eastWallX, ry, rz);
        panel.rotation.y = Math.PI * 0.5;
        panel.userData.noOutline = true;
        wallCyberGroup.add(panel);
      }

      // Smaller digital rune patch beside gatehouse east flank
      const gateRune = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.68), matRunes);
      gateRune.position.set(1.72, 0.92, ZONES.southWall.z + 0.16);
      gateRune.userData.noOutline = true;
      wallCyberGroup.add(gateRune);
    }

    // Cyber posters mounted along east alley wall
    const wallPosters = [
      { x: eastWallX + 0.012, y: 1.52, z: -1.18, w: 0.66, h: 0.98, rotY: Math.PI * 0.5, tex: textures.cyberPosterA },
      { x: eastWallX + 0.012, y: 1.60, z: -4.25, w: 0.64, h: 0.96, rotY: Math.PI * 0.5, tex: textures.cyberPosterB },
      { x: -1.78, y: 0.90, z: ZONES.southWall.z + 0.165, w: 0.36, h: 0.52, rotY: 0, tex: textures.cyberPosterA },
    ];
    for (const wp of wallPosters) {
      if (!wp.tex) continue;
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(wp.w + 0.04, wp.h + 0.04, 0.02),
        matDarkMetal
      );
      frame.position.set(wp.x, wp.y, wp.z);
      frame.rotation.y = wp.rotY;
      wallCyberGroup.add(frame);

      const pMat = createToonMaterial({
        color: 0xffffff,
        map: wp.tex,
        emissive: 0x99c8e8,
        emissiveMap: wp.tex,
        emissiveIntensity: 0.42,
        wetness: 0.4,
      });
      const poster = new THREE.Mesh(new THREE.PlaneGeometry(wp.w, wp.h), pMat);
      poster.position.set(
        wp.x + (wp.rotY ? 0.014 : 0),
        wp.y,
        wp.z + (wp.rotY ? 0 : 0.014)
      );
      poster.rotation.y = wp.rotY;
      poster.userData.noOutline = true;
      wallCyberGroup.add(poster);
    }

    // Illuminated projecting alley signboard on east wing outer wall
    const alleySignBox = new THREE.Group();
    alleySignBox.position.set(eastWallX + 0.08, 2.34, 0.95);
    wallCyberGroup.add(alleySignBox);

    const boxFrame = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.54, 1.06), matDarkMetal);
    alleySignBox.add(boxFrame);
    addEdgeOutline(boxFrame, { threshold: 26, opacity: 0.72 });

    const signFaceMat = createToonMaterial({
      color: 0xffffff,
      map: textures.neonPriceBoard || createCyberBadgeTexture('东巷茶市', 'ALLEY -> 24H', '#38E8FF'),
      emissive: 0xffffff,
      emissiveMap: textures.neonPriceBoard || null,
      emissiveIntensity: 1.15,
      wetness: 0.35,
    });
    const signFace = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.46), signFaceMat);
    signFace.position.x = 0.056;
    signFace.rotation.y = Math.PI * 0.5;
    signFace.userData.noOutline = true;
    alleySignBox.add(signFace);
    neonStripEntries.push({ material: signFaceMat, baseIntensity: 1.15, phase: 3.5, speed: 1.6 });

    // Compact wall-mounted cyber utility box + sticker accents on east alley wall
    const meterBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.46, 0.34), matLightMetal);
    meterBox.position.set(eastWallX + 0.08, 1.05, -0.35);
    wallCyberGroup.add(meterBox);
    addEdgeOutline(meterBox, { threshold: 26, opacity: 0.72 });

    const meterLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, 0.06, 0.14),
      createToonMaterial({ color: PALETTE.neonCyan, emissive: PALETTE.neonCyan, emissiveIntensity: 1.45 })
    );
    meterLed.position.set(eastWallX + 0.175, 1.16, -0.35);
    meterLed.userData.noOutline = true;
    wallCyberGroup.add(meterLed);
  }

  // --- 3F. Dual Cyber Utility Poles, Street Lamps & Overhead Sagging Wires ---
  let overheadWireCount = 0;
  {
    const poleSystem = new THREE.Group();
    poleSystem.name = 'UtilityPolesAndWires';
    cyberGroup.add(poleSystem);

    const matPole = createToonMaterial({
      color: 0x4b3f3c,
      shadeColor: PALETTE.coolShade,
      wetness: 0.45,
      roughness: 0.48,
    });
    const matInsulator = createToonMaterial({
      color: 0xcfe2ee,
      shadeColor: PALETTE.coolShade,
      wetness: 0.65,
    });
    const matWire = createToonMaterial({
      color: 0x151c28,
      shadeColor: PALETTE.coolShade,
      wetness: 0.35,
    });

    const poleSignTex = createCyberBadgeTexture('听雨区', 'GRID // 09-E', '#38E8FF');

    function buildUtilityPole(name, anchor, lampDirX, lampDirZ, phaseIdx) {
      const poleGroup = new THREE.Group();
      poleGroup.name = name;
      poleGroup.position.set(anchor.x, anchor.y, anchor.z);
      poleSystem.add(poleGroup);

      // Concrete base collar
      const collar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.19, 0.38, 10),
        matStone
      );
      collar.position.y = 0.19;
      poleGroup.add(collar);

      // Main tapered pole shaft (height 5.05)
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.072, 0.115, 5.02, 10),
        matPole
      );
      shaft.position.y = 2.51;
      poleGroup.add(shaft);

      // Transformer cylinder & cyber junction box
      const transformer = new THREE.Mesh(
        new THREE.CylinderGeometry(0.17, 0.17, 0.56, 12),
        matDarkMetal
      );
      transformer.position.set(-0.22, 3.25, 0.06);
      poleGroup.add(transformer);

      const junctionBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.42, 0.20),
        matLightMetal
      );
      junctionBox.position.set(0.0, 1.55, 0.16);
      poleGroup.add(junctionBox);

      // Glowing cyber street plate on pole
      const plateMat = createToonMaterial({
        color: 0xffffff,
        map: poleSignTex,
        emissive: 0x8be8ff,
        emissiveMap: poleSignTex,
        emissiveIntensity: 1.1,
        wetness: 0.4,
      });
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.14), plateMat);
      plate.position.set(0, 2.28, 0.115);
      plate.userData.noOutline = true;
      poleGroup.add(plate);

      // Upper & lower steel crossarms with ceramic insulators
      const insulatorWorldOffsets = [];
      for (const armY of [4.46, 4.82]) {
        const arm = new THREE.Mesh(
          new THREE.BoxGeometry(1.02, 0.065, 0.065),
          matDarkMetal
        );
        arm.position.y = armY;
        poleGroup.add(arm);

        // Diagonal support struts
        for (const sx of [-0.26, 0.26]) {
          const strut = new THREE.Mesh(
            new THREE.BoxGeometry(0.38, 0.028, 0.028),
            matDarkMetal
          );
          strut.position.set(sx, armY - 0.15, 0);
          strut.rotation.z = sx > 0 ? 0.65 : -0.65;
          poleGroup.add(strut);
        }

        for (const ix of [-0.40, -0.18, 0.18, 0.40]) {
          const ins = new THREE.Mesh(
            new THREE.CylinderGeometry(0.026, 0.032, 0.08, 8),
            matInsulator
          );
          ins.position.set(ix, armY + 0.06, 0);
          poleGroup.add(ins);
          insulatorWorldOffsets.push(
            new THREE.Vector3(anchor.x + ix, anchor.y + armY + 0.09, anchor.z)
          );
        }
      }

      // Cool cyber street lamp arm + vintage-futuristic shade
      const lampYaw = Math.atan2(lampDirX, lampDirZ);
      const lampArmGroup = new THREE.Group();
      lampArmGroup.position.y = 3.86;
      lampArmGroup.rotation.y = lampYaw;
      poleGroup.add(lampArmGroup);

      const bracketCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0.18, 0.34),
        new THREE.Vector3(0, 0.22, 0.68),
      ]);
      const bracketTube = new THREE.Mesh(
        new THREE.TubeGeometry(bracketCurve, 10, 0.024, 6, false),
        matDarkMetal
      );
      lampArmGroup.add(bracketTube);

      const shade = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, 0.13, 12),
        matDarkMetal
      );
      shade.position.set(0, 0.16, 0.68);
      lampArmGroup.add(shade);

      addEdgeOutline(poleGroup, { threshold: 28, opacity: 0.72 });

      // Glowing cool LED lamp disc
      const lampEmitMat = createToonMaterial({
        color: 0xdff7ff,
        emissive: 0x7ce6ff,
        emissiveIntensity: 1.65,
        wetness: 0,
      });
      const lampBulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 10, 8),
        lampEmitMat
      );
      lampBulb.scale.set(1.0, 0.58, 1.0);
      lampBulb.position.set(0, 0.09, 0.68);
      lampBulb.userData.noOutline = true;
      lampArmGroup.add(lampBulb);

      // Soft longitudinal + Fresnel volumetric light cone beneath street lamp
      const coneMat = createSoftLightConeMaterial({
        color: 0x8be8ff,
        opacity: 0.05,
      });
      const lampCone = new THREE.Mesh(
        new THREE.ConeGeometry(0.95, 2.35, 16, 1, true),
        coneMat
      );
      lampCone.position.set(0, -1.08, 0.68);
      lampCone.userData.noOutline = true;
      lampArmGroup.add(lampCone);

      streetLightEntries.push({
        bulbMat: lampEmitMat,
        coneMat,
        baseEmissive: 1.65,
        baseOpacity: 0.05,
        phase: phaseIdx * 2.1,
      });

      // Top red aviation / cyber beacon light (slow pulse)
      const beaconMat = createToonMaterial({
        color: 0xff3a32,
        emissive: 0xff241c,
        emissiveIntensity: 1.7,
        wetness: 0,
      });
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), beaconMat);
      beacon.position.y = 5.08;
      beacon.userData.noOutline = true;
      poleGroup.add(beacon);

      beaconMaterials.push({
        material: beaconMat,
        phase: phaseIdx * 1.9,
        speed: 1.4,
        min: 0.25,
        max: 1.95,
      });

      setShadows(poleGroup, true, true);
      return { poleGroup, insulators: insulatorWorldOffsets };
    }

    const frontPole = buildUtilityPole(
      'FrontUtilityPole',
      ANCHORS.frontUtilityPole,
      -0.75,
      -0.35,
      0
    );
    const rearPole = buildUtilityPole(
      'RearUtilityPole',
      ANCHORS.rearUtilityPole,
      -0.85,
      0.25,
      1
    );

    // 5 graceful sagging overhead wires (strictly confined inside BASE bounds [-8, +8])
    function addSaggingWire(pStart, pEnd, sagAmount, radius = 0.015) {
      const mid1 = new THREE.Vector3().lerpVectors(pStart, pEnd, 0.28);
      const midC = new THREE.Vector3().lerpVectors(pStart, pEnd, 0.5);
      const mid2 = new THREE.Vector3().lerpVectors(pStart, pEnd, 0.72);
      mid1.y -= sagAmount * 0.78;
      midC.y -= sagAmount;
      mid2.y -= sagAmount * 0.78;

      const curve = new THREE.CatmullRomCurve3([pStart, mid1, midC, mid2, pEnd]);
      const wireMesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 24, radius, 6, false),
        matWire
      );
      wireMesh.userData.noOutline = true;
      wireMesh.castShadow = false;
      poleSystem.add(wireMesh);
      overheadWireCount++;
    }

    // Indices on insulators: [0..3] = lower arm (-0.4,-0.18,0.18,0.4), [4..7] = upper arm
    // 1) Upper outer trunk wire between poles
    addSaggingWire(frontPole.insulators[7], rearPole.insulators[7], 0.72, 0.016);
    // 2) Upper inner trunk wire between poles
    addSaggingWire(frontPole.insulators[4], rearPole.insulators[4], 0.62, 0.015);
    // 3) Lower trunk wire between poles
    addSaggingWire(frontPole.insulators[0], rearPole.insulators[0], 0.82, 0.015);
    // 4) Service drop from front pole to east wing SE eave corner
    addSaggingWire(
      frontPole.insulators[1],
      new THREE.Vector3(4.78, ZONES.eastWing.eaveY + 0.08, 2.86),
      0.34,
      0.013
    );
    // 5) Service drop from rear pole to east wing NE eave corner
    addSaggingWire(
      rearPole.insulators[1],
      new THREE.Vector3(4.78, ZONES.eastWing.eaveY + 0.10, -4.35),
      0.30,
      0.013
    );
  }

  // --- 3G. Eave Cyber Security Camera & Hovering Micro-Drone ---
  const cameraHeadPivot = new THREE.Group();
  let cameraConeMat = null;
  {
    const secCamRoot = new THREE.Group();
    secCamRoot.name = 'EaveSecurityCamera';
    secCamRoot.position.set(4.86, ZONES.eastWing.eaveY - 0.12, 3.04);
    cyberGroup.add(secCamRoot);

    const mountArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.05), matDarkMetal);
    mountArm.position.set(0.06, 0.04, 0);
    secCamRoot.add(mountArm);

    cameraHeadPivot.position.set(0.14, -0.02, 0.02);
    cameraHeadPivot.rotation.set(0.32, 0.65, 0);
    secCamRoot.add(cameraHeadPivot);

    const camHousing = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.11, 0.24), matLightMetal);
    cameraHeadPivot.add(camHousing);
    addEdgeOutline(camHousing, { threshold: 26, opacity: 0.72 });

    const lensRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.046, 0.04, 10),
      matDarkMetal
    );
    lensRing.rotation.x = Math.PI * 0.5;
    lensRing.position.z = 0.13;
    cameraHeadPivot.add(lensRing);

    const lensEye = new THREE.Mesh(
      new THREE.CircleGeometry(0.032, 10),
      createToonMaterial({
        color: PALETTE.neonCyan,
        emissive: PALETTE.neonCyan,
        emissiveIntensity: 1.8,
      })
    );
    lensEye.position.z = 0.152;
    lensEye.userData.noOutline = true;
    cameraHeadPivot.add(lensEye);

    // Soft longitudinal + Fresnel cyan scanning cone projecting from lens
    cameraConeMat = createSoftLightConeMaterial({
      color: PALETTE.neonCyan,
      opacity: 0.05,
    });
    const scanCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 1.35, 16, 1, true),
      cameraConeMat
    );
    scanCone.rotation.x = -Math.PI * 0.5;
    scanCone.position.z = 0.82;
    scanCone.userData.noOutline = true;
    cameraHeadPivot.add(scanCone);
  }

  // Hovering quad-rotor micro-drone above east alley (base: 6.0, 2.85, 0.6)
  const droneBasePos = new THREE.Vector3(6.0, 2.85, 0.6);
  const droneGroup = new THREE.Group();
  droneGroup.name = 'AlleyMicroDrone';
  droneGroup.position.copy(droneBasePos);
  cyberGroup.add(droneGroup);

  let droneScanConeMat = null;
  {
    const matDroneBody = createToonMaterial({
      color: 0x364457,
      shadeColor: PALETTE.coolShade,
      wetness: 0.55,
      roughness: 0.3,
    });
    const matDroneAccent = createToonMaterial({
      color: PALETTE.neonCyan,
      emissive: PALETTE.neonCyan,
      emissiveIntensity: 1.45,
      wetness: 0,
    });
    const matCargo = createToonMaterial({
      color: 0xc26c38,
      shadeColor: PALETTE.warmShade,
      wetness: 0.4,
    });

    // Sleek octagonal central chassis + hull outline
    const chassis = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.16, 0.085, 8),
      matDroneBody
    );
    droneGroup.add(chassis);
    addHullOutline(chassis, { scale: 1.055 });

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.10, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55),
      matLightMetal
    );
    dome.position.y = 0.03;
    droneGroup.add(dome);
    addHullOutline(dome, { scale: 1.05 });

    // Compact tea-delivery parcel slung underneath
    const parcel = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.10, 0.15), matCargo);
    parcel.position.y = -0.09;
    droneGroup.add(parcel);
    addHullOutline(parcel, { scale: 1.05 });

    // Glowing front sensor visor
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.032, 0.04), matDroneAccent);
    visor.position.set(0, 0.005, 0.15);
    visor.userData.noOutline = true;
    droneGroup.add(visor);

    // 4 quad-rotor arms, protective rings, and spinning rotors
    const rotorMat = new THREE.MeshBasicMaterial({
      color: 0xaeeeff,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const dx = Math.cos(a);
      const dz = Math.sin(a);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.022, 0.028), matDarkMetal);
      arm.position.set(dx * 0.18, 0.01, dz * 0.18);
      arm.rotation.y = -a;
      droneGroup.add(arm);

      const guard = new THREE.Mesh(
        new THREE.TorusGeometry(0.085, 0.011, 6, 14),
        matDarkMetal
      );
      guard.rotation.x = Math.PI * 0.5;
      guard.position.set(dx * 0.28, 0.025, dz * 0.28);
      droneGroup.add(guard);

      const rotorPivot = new THREE.Group();
      rotorPivot.position.set(dx * 0.28, 0.032, dz * 0.28);
      droneGroup.add(rotorPivot);

      const bladeA = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.006, 0.02), matLightMetal);
      const bladeB = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.006, 0.145), matLightMetal);
      bladeA.userData.noOutline = true;
      bladeB.userData.noOutline = true;
      rotorPivot.add(bladeA, bladeB);

      const blurDisc = new THREE.Mesh(new THREE.CircleGeometry(0.078, 12), rotorMat);
      blurDisc.rotation.x = -Math.PI * 0.5;
      blurDisc.userData.noOutline = true;
      rotorPivot.add(blurDisc);

      droneRotors.push({ pivot: rotorPivot, dir: i % 2 === 0 ? 1 : -1 });
    }

    // Downward soft volumetric cyan scan cone beneath drone
    droneScanConeMat = createSoftLightConeMaterial({
      color: PALETTE.neonCyan,
      opacity: 0.05,
    });
    const droneCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.46, 1.45, 16, 1, true),
      droneScanConeMat
    );
    droneCone.position.y = -0.84;
    droneCone.userData.noOutline = true;
    droneGroup.add(droneCone);

    setShadows(droneGroup, true, false);
  }

  // =========================================================================
  // 4. ANIMATION LOOP & DIAGNOSTICS
  // =========================================================================
  const diagnostics = {
    dronePos: { x: droneBasePos.x, y: droneBasePos.y, z: droneBasePos.z },
    glitchActive: false,
    neonPulse: 1.35,
    counts: {
      windSwayItems: windSwayItems.length,
      lanterns: lanternEntries.length,
      neonStrips: neonStripEntries.length,
      holograms: hologramMaterials.length,
      overheadWires: overheadWireCount,
    },
  };

  // Deterministic 5~7s hologram glitch scheduler (120ms burst duration)
  const GLITCH_DURATION = 0.12;
  let glitchCycleIndex = 0;
  let nextGlitchStart = 5.4;
  let lastElapsed = -1;

  function computeGlitchInterval(idx) {
    // Deterministic values strictly within [5.1, 6.9] seconds
    const frac = Math.abs(Math.sin(idx * 12.9898 + 4.1414) * 43758.5453) % 1;
    return 5.1 + frac * 1.8;
  }

  function update(elapsed = 0, delta = 0.016) {
    const t = Number.isFinite(elapsed) ? elapsed : 0;
    const dt = Number.isFinite(delta) ? Math.min(Math.max(delta, 0), 0.1) : 0.016;

    // Reset glitch scheduler if timeline rewinds
    if (t < lastElapsed) {
      glitchCycleIndex = 0;
      nextGlitchStart = 5.4;
    }
    lastElapsed = t;

    // 1. Out-of-phase botanical wind sway (banana leaves, bamboo tips, pine cloud pads, shrubs)
    for (let i = 0; i < windSwayItems.length; i++) {
      const item = windSwayItems[i];
      const waveA = Math.sin(t * item.speed + item.phase);
      const waveB = Math.sin(t * (item.speed * 1.83) + item.phase * 1.7) * 0.35;
      item.pivot.rotation.x = item.baseRotX + (waveA + waveB) * item.ampX;
      item.pivot.rotation.z =
        item.baseRotZ + (Math.cos(t * item.speed * 0.92 + item.phase) + waveB) * item.ampZ;
    }

    // 2. Out-of-phase architectural neon breathing
    let neonSum = 0;
    for (let i = 0; i < neonStripEntries.length; i++) {
      const entry = neonStripEntries[i];
      const breath = 0.84 + 0.18 * Math.sin(t * entry.speed + entry.phase);
      const intensity = entry.baseIntensity * breath;
      entry.material.emissiveIntensity = intensity;
      neonSum += intensity;
    }
    diagnostics.neonPulse =
      neonStripEntries.length > 0
        ? Number((neonSum / neonStripEntries.length).toFixed(3))
        : 1.35;

    // 3. Holograms: uTime + periodic 120ms horizontal glitch burst every 5~7s
    while (t >= nextGlitchStart + GLITCH_DURATION) {
      glitchCycleIndex++;
      nextGlitchStart += computeGlitchInterval(glitchCycleIndex);
    }
    const glitchActive = t >= nextGlitchStart && t < nextGlitchStart + GLITCH_DURATION;
    diagnostics.glitchActive = glitchActive;

    const glitchLevel = glitchActive ? 1.68 : 0.15;
    for (let i = 0; i < hologramMaterials.length; i++) {
      const mat = hologramMaterials[i];
      if (mat.uniforms?.uTime) mat.uniforms.uTime.value = t;
      if (mat.uniforms?.uGlitch) mat.uniforms.uGlitch.value = glitchLevel;
    }

    // Floating holographic sub-tags gentle bobbing
    for (let i = 0; i < floatingDecoItems.length; i++) {
      const fd = floatingDecoItems[i];
      fd.mesh.position.y = fd.baseY + Math.sin(t * fd.speed + fd.phase) * fd.amp;
    }

    // 4. Hovering micro-drone gentle figure-8 flight strictly within east alley bounds
    const omega = 0.52;
    const dx = Math.sin(t * omega) * 0.36;
    const dz = Math.sin(t * omega * 2.0) * 0.56;
    const dy = Math.sin(t * 1.75) * 0.11;

    const newX = THREE.MathUtils.clamp(droneBasePos.x + dx, BASE.minX + 0.8, BASE.maxX - 0.8);
    const newY = droneBasePos.y + dy;
    const newZ = THREE.MathUtils.clamp(droneBasePos.z + dz, BASE.minZ + 0.8, BASE.maxZ - 0.8);

    droneGroup.position.set(newX, newY, newZ);

    // Subtle banking & yaw into figure-8 velocity
    const vx = Math.cos(t * omega) * 0.36 * omega;
    const vz = Math.cos(t * omega * 2.0) * 0.56 * omega * 2.0;
    droneGroup.rotation.y = Math.atan2(vx, vz) * 0.35;
    droneGroup.rotation.z = -vx * 0.28;
    droneGroup.rotation.x = vz * 0.14;

    for (let i = 0; i < droneRotors.length; i++) {
      droneRotors[i].pivot.rotation.y += dt * 28.0 * droneRotors[i].dir;
    }
    if (droneScanConeMat?.uniforms?.uOpacity) {
      droneScanConeMat.uniforms.uOpacity.value = 0.042 + 0.008 * Math.sin(t * 2.8);
    }

    diagnostics.dronePos.x = Number(newX.toFixed(3));
    diagnostics.dronePos.y = Number(newY.toFixed(3));
    diagnostics.dronePos.z = Number(newZ.toFixed(3));

    // 5. Eave security camera slow horizontal patrol sweep
    cameraHeadPivot.rotation.y = 0.65 + Math.sin(t * 0.62) * 0.62;
    if (cameraConeMat?.uniforms?.uOpacity) {
      cameraConeMat.uniforms.uOpacity.value = 0.040 + 0.010 * Math.sin(t * 2.1);
    }

    // 6. Street lamp subtle flicker & pole top red beacon slow pulse
    for (let i = 0; i < streetLightEntries.length; i++) {
      const sl = streetLightEntries[i];
      const ripple =
        0.94 +
        0.05 * Math.sin(t * 2.4 + sl.phase) +
        0.025 * Math.sin(t * 11.7 + sl.phase * 2.0);
      sl.bulbMat.emissiveIntensity = sl.baseEmissive * ripple;
      if (sl.coneMat?.uniforms?.uOpacity) {
        sl.coneMat.uniforms.uOpacity.value = sl.baseOpacity * ripple;
      }
    }
    for (let i = 0; i < beaconMaterials.length; i++) {
      const bm = beaconMaterials[i];
      const pulse = 0.5 + 0.5 * Math.sin(t * bm.speed + bm.phase);
      const shaped = Math.pow(pulse, 1.8);
      bm.material.emissiveIntensity = THREE.MathUtils.lerp(bm.min, bm.max, shaped);
    }

    // 7. Outdoor red lanterns gentle wind swing & warm breathing glow
    for (let i = 0; i < lanternEntries.length; i++) {
      const le = lanternEntries[i];
      le.pivot.rotation.z = Math.sin(t * le.speed + le.phase) * 0.055;
      le.pivot.rotation.x = Math.cos(t * le.speed * 0.82 + le.phase) * 0.036;
      const warmPulse = 0.92 + 0.10 * Math.sin(t * 1.9 + le.phase);
      le.bodyMat.emissiveIntensity = le.baseEmissive * warmPulse;
      le.glowMat.opacity = 0.34 + 0.12 * warmPulse;
    }

    // 8. Courtyard ceramic vat concentric water ripples
    for (let i = 0; i < waterMaterials.length; i++) {
      const wm = waterMaterials[i];
      if (wm.uniforms?.uTime) wm.uniforms.uTime.value = t;
    }
  }

  return {
    group,
    update,
    diagnostics,
  };
}
