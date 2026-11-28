import * as THREE from 'three';
import { ELEVATIONS, PALETTE } from '../core/layout.js';
import {
  addEdgeOutline,
  addHullOutline,
  createHologramMaterial,
  createToonMaterial,
} from '../core/toonPipeline.js';

const FLOOR_Y = ELEVATIONS.interiorFloor; // 0.36

// Deterministic PRNG for repeatable dense prop placement
function createRng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function markNoOutline(obj) {
  obj.userData.noOutline = true;
  return obj;
}

function setShadow(obj, cast = true, receive = true) {
  if (obj.isMesh) {
    obj.castShadow = cast;
    obj.receiveShadow = receive;
  } else if (typeof obj.traverse === 'function') {
    obj.traverse((child) => {
      if (child.isMesh && !child.userData.isOutline) {
        child.castShadow = cast;
        child.receiveShadow = receive;
      }
    });
  }
  return obj;
}

function createCanvasTexture(width, height, drawFn, { repeat = false, srgb = true } = {}) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Local specialty Canvas2D textures for interior props:
 * bamboo woven tea mat, soft rising steam puff, tea-bar touch console,
 * cool-light wall lightbox, and blue-and-white porcelain glaze band.
 */
function createInteriorTextures() {
  // 1. Woven bamboo tea mat (竹编茶席)
  const bambooMat = createCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#C9A56B';
    ctx.fillRect(0, 0, w, h);

    // Horizontal thin bamboo slats
    for (let y = 0; y < h; y += 6) {
      const shade = (y / 6) % 2 === 0 ? '#D4B278' : '#B99259';
      ctx.fillStyle = shade;
      ctx.fillRect(0, y, w, 5);
      ctx.fillStyle = 'rgba(72, 42, 16, 0.35)';
      ctx.fillRect(0, y + 5, w, 1);
    }

    // Vertical dark woven binding threads
    for (let x = 22; x < w; x += 42) {
      ctx.fillStyle = '#4B2E19';
      ctx.fillRect(x, 0, 5, h);
      ctx.fillStyle = '#E8CE9A';
      for (let y = 0; y < h; y += 12) {
        ctx.fillRect(x + 1, y + 2, 3, 4);
      }
    }

    // Cloth brocade border trim
    ctx.strokeStyle = '#33455C';
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.strokeStyle = '#E3C07A';
    ctx.lineWidth = 2;
    ctx.strokeRect(15, 15, w - 30, h - 30);
  });

  // 2. Soft translucent tea steam wisp (热蒸汽片)
  const steamWisp = createCanvasTexture(128, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);

    const puffs = [
      { x: 0.5, y: 0.78, rx: 0.24, ry: 0.16, a: 0.44 },
      { x: 0.42, y: 0.58, rx: 0.28, ry: 0.19, a: 0.36 },
      { x: 0.58, y: 0.40, rx: 0.30, ry: 0.20, a: 0.28 },
      { x: 0.48, y: 0.22, rx: 0.26, ry: 0.17, a: 0.18 },
    ];

    for (const p of puffs) {
      ctx.save();
      ctx.translate(p.x * w, p.y * h);
      ctx.scale(1, p.ry / p.rx);
      const r = p.rx * w;
      const g = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r);
      g.addColorStop(0, `rgba(255, 246, 232, ${p.a})`);
      g.addColorStop(0.55, `rgba(232, 240, 248, ${(p.a * 0.45).toFixed(3)})`);
      g.addColorStop(1, 'rgba(232, 240, 248, 0.0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });

  // 3. Tea bar embedded transparent touch interface (透明触控界面)
  const touchPanel = createCanvasTexture(256, 160, (ctx, w, h) => {
    ctx.fillStyle = 'rgba(10, 28, 46, 0.76)';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#38E8FF';
    ctx.lineWidth = 3;
    ctx.strokeRect(6, 6, w - 12, h - 12);

    // Top status bar
    ctx.fillStyle = 'rgba(56, 232, 255, 0.24)';
    ctx.fillRect(12, 12, w - 24, 24);
    ctx.fillStyle = '#D8FAFF';
    ctx.font = 'bold 13px monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('BREW OS // 88.5°C', 18, 24);
    ctx.fillStyle = '#FFA23A';
    ctx.textAlign = 'right';
    ctx.fillText('ORDER #14', w - 18, 24);

    // Left circular temp dial
    ctx.strokeStyle = '#38E8FF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(58, 96, 32, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#FFA23A';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(58, 96, 25, -Math.PI * 0.8, Math.PI * 0.45);
    ctx.stroke();
    ctx.fillStyle = '#FFE4B8';
    ctx.font = 'bold 16px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('88°', 58, 98);

    // Right touch tiles
    const labels = ['冲泡', '控温', '茶单', '出杯'];
    labels.forEach((lbl, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const bx = 112 + col * 66;
      const by = 50 + row * 48;
      ctx.fillStyle = i === 0 ? 'rgba(56, 232, 255, 0.30)' : 'rgba(196, 77, 255, 0.18)';
      ctx.fillRect(bx, by, 58, 38);
      ctx.strokeStyle = i === 0 ? '#38E8FF' : '#C44DFF';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(bx, by, 58, 38);
      ctx.fillStyle = '#E8FCFF';
      ctx.font = 'bold 15px "Noto Sans SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(lbl, bx + 29, by + 20);
    });
  });

  // 4. Cool-light back wall lightbox (冷光灯箱)
  const coolLightbox = createCanvasTexture(256, 192, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#0D2A42');
    grad.addColorStop(0.5, '#17486B');
    grad.addColorStop(1, '#1A2D56');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Glowing cyan border
    ctx.strokeStyle = '#5AEFFF';
    ctx.lineWidth = 5;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = 'rgba(196, 77, 255, 0.75)';
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, w - 36, h - 36);

    // Stylized geometric mountain/rain emblem
    ctx.strokeStyle = 'rgba(128, 238, 255, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w / 2, 74, 34, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#E6FCFF';
    ctx.font = 'bold 34px "Noto Serif SC", "Songti SC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('静听夜雨', w / 2, 78);

    ctx.fillStyle = '#7CEEFF';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('RAIN TEA LAB // 2088', w / 2, 134);

    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#38E8FF' : '#C44DFF';
      ctx.fillRect(54 + i * 26, 152, 18, 6);
    }
  });

  // 5. Blue-and-white porcelain band texture (青花瓷碗纹样)
  const blueWhitePorcelain = createCanvasTexture(128, 64, (ctx, w, h) => {
    ctx.fillStyle = '#E8EEF2';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#2A558C';
    ctx.fillRect(0, 4, w, 4);
    ctx.fillRect(0, h - 8, w, 3);

    // Stylized cobalt floral wave motifs
    ctx.strokeStyle = '#2B5B96';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 4) {
      const y = h * 0.5 + Math.sin((x / w) * Math.PI * 6) * 9;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    for (let x = 10; x < w; x += 21) {
      ctx.fillStyle = '#3266A8';
      ctx.beginPath();
      ctx.arc(x, h * 0.5, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  return {
    bambooMat,
    steamWisp,
    touchPanel,
    coolLightbox,
    blueWhitePorcelain,
  };
}

/**
 * Shared material kit for the tea house interior & east wing shop.
 * All interior warm woods use PALETTE.warmShade so interior shadows remain cozy amber-brown.
 */
function createMaterialKit(textures, localTex) {
  const warmWood = createToonMaterial({
    color: 0x8a4d28,
    map: textures?.warmWood || null,
    shadeColor: PALETTE.warmShade,
    shadeStrength: 0.58,
    wetness: 0.08,
    wetSpecColor: PALETTE.wetSpecWarm,
    roughness: 0.62,
  });

  const darkWood = createToonMaterial({
    color: 0x4d2815,
    map: textures?.warmWood || null,
    shadeColor: 0x26120c,
    shadeStrength: 0.65,
    wetness: 0.10,
    wetSpecColor: PALETTE.wetSpecWarm,
    roughness: 0.55,
  });

  const lightWood = createToonMaterial({
    color: 0xb67240,
    map: textures?.warmWood || null,
    shadeColor: PALETTE.warmShade,
    shadeStrength: 0.52,
    wetness: 0.06,
    wetSpecColor: PALETTE.wetSpecWarm,
    roughness: 0.65,
  });

  const bambooMat = createToonMaterial({
    color: 0xf4e4c2,
    map: localTex.bambooMat || null,
    shadeColor: PALETTE.warmShade,
    shadeStrength: 0.45,
    wetness: 0.04,
    roughness: 0.78,
  });

  const bambooWeave = createToonMaterial({
    color: 0xc29354,
    shadeColor: PALETTE.warmShade,
    shadeStrength: 0.55,
    wetness: 0.05,
    roughness: 0.78,
  });

  const brassMetal = createToonMaterial({
    color: 0xd09a4e,
    shadeColor: 0x4a2f16,
    shadeStrength: 0.5,
    wetness: 0.35,
    wetSpecColor: PALETTE.wetSpecWarm,
    roughness: 0.32,
  });

  const darkIron = createToonMaterial({
    color: 0x2b303a,
    shadeColor: PALETTE.coolShade,
    shadeStrength: 0.62,
    wetness: 0.25,
    roughness: 0.42,
  });

  const blackClay = createToonMaterial({
    color: 0x282528,
    shadeColor: 0x16141a,
    shadeStrength: 0.65,
    wetness: 0.22,
    wetSpecColor: PALETTE.wetSpecWarm,
    roughness: 0.48,
  });

  const porcelainWhite = createToonMaterial({
    color: 0xeef2f4,
    shadeColor: 0x6f7f94,
    shadeStrength: 0.45,
    wetness: 0.36,
    wetSpecColor: 0xffffff,
    roughness: 0.22,
  });

  const blueWhitePorcelain = createToonMaterial({
    color: 0xffffff,
    map: localTex.blueWhitePorcelain || null,
    shadeColor: 0x4e6380,
    shadeStrength: 0.46,
    wetness: 0.36,
    wetSpecColor: 0xffffff,
    roughness: 0.22,
  });

  const celadon = createToonMaterial({
    color: 0x7cb5a6,
    shadeColor: 0x2a5452,
    shadeStrength: 0.54,
    wetness: 0.38,
    wetSpecColor: PALETTE.wetSpecCool,
    roughness: 0.24,
  });

  const terracottaClay = createToonMaterial({
    color: 0xa44d33,
    shadeColor: 0x4a1d14,
    shadeStrength: 0.58,
    wetness: 0.22,
    wetSpecColor: PALETTE.wetSpecWarm,
    roughness: 0.42,
  });

  const cobaltGlaze = createToonMaterial({
    color: 0x2c5c8f,
    shadeColor: 0x122746,
    shadeStrength: 0.58,
    wetness: 0.38,
    wetSpecColor: PALETTE.wetSpecCool,
    roughness: 0.22,
  });

  const ochreGlaze = createToonMaterial({
    color: 0xc98b3c,
    shadeColor: 0x5c3614,
    shadeStrength: 0.56,
    wetness: 0.32,
    wetSpecColor: PALETTE.wetSpecWarm,
    roughness: 0.26,
  });

  const plumGlaze = createToonMaterial({
    color: 0x783a4c,
    shadeColor: 0x331624,
    shadeStrength: 0.58,
    wetness: 0.34,
    wetSpecColor: PALETTE.wetSpecWarm,
    roughness: 0.26,
  });

  const redLabel = createToonMaterial({
    color: 0xc93b2c,
    shadeColor: 0x581612,
    shadeStrength: 0.5,
    wetness: 0.05,
    roughness: 0.72,
  });

  const creamFabric = createToonMaterial({
    color: 0xe6d4b5,
    shadeColor: 0x6e543b,
    shadeStrength: 0.48,
    wetness: 0.02,
    roughness: 0.85,
    side: THREE.DoubleSide,
  });

  const cushionColors = [0x9c463d, 0x3f5e6e, 0xb88446, 0x586d54];
  const cushions = cushionColors.map((c) =>
    createToonMaterial({
      color: c,
      shadeColor: PALETTE.warmShade,
      shadeStrength: 0.54,
      wetness: 0.02,
      roughness: 0.88,
    })
  );

  const foliage = createToonMaterial({
    color: 0x4b8764,
    shadeColor: PALETTE.foliageShade,
    shadeStrength: 0.62,
    wetness: 0.14,
    roughness: 0.62,
    side: THREE.DoubleSide,
  });

  const foliageBright = createToonMaterial({
    color: 0x6ca676,
    shadeColor: PALETTE.foliageShade,
    shadeStrength: 0.55,
    wetness: 0.14,
    roughness: 0.60,
    side: THREE.DoubleSide,
  });

  const paperWarm = createToonMaterial({
    color: 0xf0dfbe,
    shadeColor: 0x7c5a38,
    shadeStrength: 0.45,
    wetness: 0.02,
    roughness: 0.85,
  });

  const teaLiquid = createToonMaterial({
    color: 0xc87d28,
    emissive: 0x442208,
    emissiveIntensity: 0.25,
    shadeColor: 0x4c2808,
    wetness: 0.55,
    roughness: 0.12,
  });

  const emberGlow = createToonMaterial({
    color: 0xff8028,
    emissive: 0xff5a14,
    emissiveIntensity: 1.4,
    shadeColor: 0x6b1d08,
    wetness: 0.0,
  });

  const cyanStrip = new THREE.MeshBasicMaterial({
    color: PALETTE.neonCyan,
  });
  // Slight HDR boost for crisp selective bloom on LED accent strips
  cyanStrip.color.multiplyScalar(1.32);

  const magentaStrip = new THREE.MeshBasicMaterial({
    color: PALETTE.neonMagenta,
  });
  magentaStrip.color.multiplyScalar(1.25);

  const warmGlowBackdrop = new THREE.MeshBasicMaterial({
    color: 0xffb357,
  });
  warmGlowBackdrop.color.multiplyScalar(1.15);

  return {
    warmWood,
    darkWood,
    lightWood,
    bambooMat,
    bambooWeave,
    brassMetal,
    darkIron,
    blackClay,
    porcelainWhite,
    blueWhitePorcelain,
    celadon,
    terracottaClay,
    cobaltGlaze,
    ochreGlaze,
    plumGlaze,
    redLabel,
    creamFabric,
    cushions,
    foliage,
    foliageBright,
    paperWarm,
    teaLiquid,
    emberGlow,
    cyanStrip,
    magentaStrip,
    warmGlowBackdrop,
    jarPalette: [celadon, cobaltGlaze, ochreGlaze, terracottaClay, plumGlaze, porcelainWhite],
  };
}

// ---------- Reusable Prop Builders (all local y = 0 at base) ----------

function buildCeramicJar(radius, height, material, mats, { withLabel = true } = {}) {
  const g = new THREE.Group();
  const pts = [
    new THREE.Vector2(radius * 0.62, 0),
    new THREE.Vector2(radius * 0.86, height * 0.20),
    new THREE.Vector2(radius * 1.0, height * 0.52),
    new THREE.Vector2(radius * 0.88, height * 0.78),
    new THREE.Vector2(radius * 0.52, height * 0.88),
    new THREE.Vector2(radius * 0.58, height * 0.96),
  ];
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 12), material);
  g.add(body);

  // Lid + knob
  const lid = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.48, radius * 0.56, height * 0.09, 10),
    mats.darkWood
  );
  lid.position.y = height * 0.96;
  g.add(lid);

  const knob = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 0.14, 8, 6),
    mats.brassMetal
  );
  knob.position.y = height * 1.03;
  markNoOutline(knob);
  g.add(knob);

  if (withLabel) {
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(radius * 0.72, height * 0.34),
      mats.redLabel
    );
    label.position.set(0, height * 0.52, radius * 0.99);
    markNoOutline(label);
    g.add(label);
  }

  return g;
}

function buildTeapot(scale, bodyMat, mats) {
  const g = new THREE.Group();
  const r = 0.082 * scale;
  const h = 0.115 * scale;

  const pts = [
    new THREE.Vector2(r * 0.65, 0),
    new THREE.Vector2(r * 1.02, h * 0.35),
    new THREE.Vector2(r * 0.96, h * 0.70),
    new THREE.Vector2(r * 0.62, h * 0.90),
    new THREE.Vector2(r * 0.58, h * 0.98),
  ];
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 12), bodyMat);
  g.add(body);

  // Lid
  const lid = new THREE.Mesh(
    new THREE.CylinderGeometry(r * 0.52, r * 0.58, h * 0.14, 10),
    bodyMat
  );
  lid.position.y = h * 0.98;
  g.add(lid);

  const knob = new THREE.Mesh(new THREE.SphereGeometry(r * 0.18, 8, 6), bodyMat);
  knob.position.y = h * 1.12;
  markNoOutline(knob);
  g.add(knob);

  // Curved spout
  const spout = new THREE.Mesh(
    new THREE.CylinderGeometry(r * 0.12, r * 0.24, r * 1.1, 8),
    bodyMat
  );
  spout.position.set(r * 1.02, h * 0.58, 0);
  spout.rotation.z = -0.78;
  markNoOutline(spout);
  g.add(spout);

  // Handle ring
  const handle = new THREE.Mesh(
    new THREE.TorusGeometry(r * 0.52, r * 0.11, 6, 12, Math.PI * 1.35),
    bodyMat
  );
  handle.position.set(-r * 0.85, h * 0.54, 0);
  handle.rotation.z = Math.PI * 0.32;
  markNoOutline(handle);
  g.add(handle);

  return g;
}

function buildTeaCup(mats, mat = mats.porcelainWhite) {
  const g = new THREE.Group();
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.022, 0.042, 10), mat);
  cup.position.y = 0.021;
  markNoOutline(cup);
  g.add(cup);

  const tea = new THREE.Mesh(new THREE.CircleGeometry(0.027, 10), mats.teaLiquid);
  tea.rotation.x = -Math.PI / 2;
  tea.position.y = 0.036;
  markNoOutline(tea);
  g.add(tea);

  return g;
}

function buildFairnessPitcher(mats) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.044, 0.052, 0.088, 10),
    mats.porcelainWhite
  );
  body.position.y = 0.044;
  markNoOutline(body);
  g.add(body);

  const tea = new THREE.Mesh(new THREE.CircleGeometry(0.039, 10), mats.teaLiquid);
  tea.rotation.x = -Math.PI / 2;
  tea.position.y = 0.072;
  markNoOutline(tea);
  g.add(tea);

  const handle = new THREE.Mesh(
    new THREE.TorusGeometry(0.028, 0.007, 6, 10, Math.PI * 1.2),
    mats.porcelainWhite
  );
  handle.position.set(-0.045, 0.048, 0);
  handle.rotation.z = Math.PI * 0.4;
  markNoOutline(handle);
  g.add(handle);

  return g;
}

function buildWoodenTray(w, d, mats) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.016, d), mats.darkWood);
  base.position.y = 0.008;
  g.add(base);

  const rimH = 0.028;
  const rimT = 0.016;
  const north = new THREE.Mesh(new THREE.BoxGeometry(w, rimH, rimT), mats.warmWood);
  north.position.set(0, rimH / 2 + 0.004, -d / 2 + rimT / 2);
  const south = north.clone();
  south.position.z = d / 2 - rimT / 2;

  const west = new THREE.Mesh(new THREE.BoxGeometry(rimT, rimH, d), mats.warmWood);
  west.position.set(-w / 2 + rimT / 2, rimH / 2 + 0.004, 0);
  const east = west.clone();
  east.position.x = w / 2 - rimT / 2;

  g.add(north, south, west, east);
  return g;
}

function buildMiniBonsai(mats, scale = 1.0) {
  const g = new THREE.Group();
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075 * scale, 0.056 * scale, 0.064 * scale, 8),
    mats.celadon
  );
  pot.position.y = 0.032 * scale;
  g.add(pot);

  const soil = new THREE.Mesh(
    new THREE.CircleGeometry(0.068 * scale, 8),
    mats.darkWood
  );
  soil.rotation.x = -Math.PI / 2;
  soil.position.y = 0.062 * scale;
  markNoOutline(soil);
  g.add(soil);

  // Curved bonsai trunk
  const trunk1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012 * scale, 0.018 * scale, 0.095 * scale, 6),
    mats.darkWood
  );
  trunk1.position.set(-0.01 * scale, 0.10 * scale, 0);
  trunk1.rotation.z = 0.28;
  markNoOutline(trunk1);
  g.add(trunk1);

  const trunk2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.009 * scale, 0.013 * scale, 0.075 * scale, 6),
    mats.darkWood
  );
  trunk2.position.set(0.018 * scale, 0.155 * scale, 0.006 * scale);
  trunk2.rotation.z = -0.35;
  markNoOutline(trunk2);
  g.add(trunk2);

  // Stylized foliage pads
  const pads = [
    [-0.036, 0.145, 0.012, 0.055],
    [0.032, 0.195, -0.008, 0.062],
    [0.002, 0.228, 0.014, 0.048],
  ];
  pads.forEach(([px, py, pz, pr], idx) => {
    const pad = new THREE.Mesh(
      new THREE.DodecahedronGeometry(pr * scale, 0),
      idx % 2 === 0 ? mats.foliage : mats.foliageBright
    );
    pad.scale.set(1.25, 0.56, 1.15);
    pad.position.set(px * scale, py * scale, pz * scale);
    markNoOutline(pad);
    g.add(pad);
  });

  return g;
}

function buildFloorCushion(mats, colorIdx = 0) {
  const g = new THREE.Group();
  const mat = mats.cushions[colorIdx % mats.cushions.length];

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.27, 0.078, 16), mat);
  base.position.y = 0.039;
  g.add(base);

  const topCap = new THREE.Mesh(new THREE.SphereGeometry(0.255, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.45), mat);
  topCap.scale.set(1, 0.24, 1);
  topCap.position.y = 0.066;
  markNoOutline(topCap);
  g.add(topCap);

  // Piping trim ring & center tuft button
  const piping = new THREE.Mesh(
    new THREE.TorusGeometry(0.256, 0.011, 6, 18),
    mats.creamFabric
  );
  piping.rotation.x = Math.PI / 2;
  piping.position.y = 0.072;
  markNoOutline(piping);
  g.add(piping);

  const button = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.014, 10), mats.creamFabric);
  button.position.y = 0.118;
  markNoOutline(button);
  g.add(button);

  return g;
}

function buildLowTeaTable(width, depth, height, mats, { hasSmallHolo = false, holoTexture = null, holograms = null } = {}) {
  const g = new THREE.Group();

  // Tabletop plank
  const topThickness = 0.048;
  const top = new THREE.Mesh(new THREE.BoxGeometry(width, topThickness, depth), mats.warmWood);
  top.position.y = height - topThickness / 2;
  g.add(top);

  // Recessed carved apron beneath tabletop
  const apronH = 0.078;
  const apron = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.10, apronH, depth - 0.10),
    mats.darkWood
  );
  apron.position.y = height - topThickness - apronH / 2;
  g.add(apron);

  // Four sturdy square timber legs with lower stretchers
  const legW = 0.065;
  const legH = height - topThickness;
  const lx = width / 2 - 0.085;
  const lz = depth / 2 - 0.085;
  const legOffsets = [
    [-lx, -lz],
    [lx, -lz],
    [-lx, lz],
    [lx, lz],
  ];
  for (const [ox, oz] of legOffsets) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(legW, legH, legW), mats.darkWood);
    leg.position.set(ox, legH / 2, oz);
    g.add(leg);
  }

  // Side stretchers
  const sideBarL = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.036, depth - 0.17), mats.warmWood);
  sideBarL.position.set(-lx, 0.11, 0);
  const sideBarR = sideBarL.clone();
  sideBarR.position.x = lx;
  g.add(sideBarL, sideBarR);

  // Woven bamboo tea mat on tabletop
  const matMesh = new THREE.Mesh(
    new THREE.BoxGeometry(width * 0.78, 0.008, depth * 0.68),
    mats.bambooMat
  );
  matMesh.position.y = height + 0.004;
  markNoOutline(matMesh);
  g.add(matMesh);

  // Wooden serving tray + teapot + fairness pitcher + teacups + bonsai
  const tray = buildWoodenTray(0.46, 0.30, mats);
  tray.position.set(-width * 0.14, height + 0.008, 0.02);
  g.add(tray);

  const pot = buildTeapot(1.05, mats.terracottaClay, mats);
  pot.position.set(-width * 0.21, height + 0.024, -0.02);
  pot.rotation.y = 0.45;
  g.add(pot);

  const pitcher = buildFairnessPitcher(mats);
  pitcher.position.set(-width * 0.05, height + 0.024, 0.04);
  pitcher.rotation.y = -0.6;
  g.add(pitcher);

  const cupOffsets = [
    [0.14, 0.11],
    [0.24, 0.03],
    [0.16, -0.10],
    [-0.06, 0.22],
  ];
  cupOffsets.forEach(([cx, cz], idx) => {
    const cup = buildTeaCup(mats, idx % 2 === 0 ? mats.blueWhitePorcelain : mats.porcelainWhite);
    cup.position.set(cx, height + 0.008, cz);
    g.add(cup);
  });

  const bonsai = buildMiniBonsai(mats, 0.92);
  bonsai.position.set(width * 0.33, height + 0.006, -depth * 0.20);
  g.add(bonsai);

  // Optional floating mini holographic tabletop menu card
  if (hasSmallHolo && holograms) {
    const emitterBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.068, 0.022, 12),
      mats.darkIron
    );
    emitterBase.position.set(width * 0.32, height + 0.011, depth * 0.22);
    g.add(emitterBase);

    const ring = new THREE.Mesh(new THREE.RingGeometry(0.026, 0.044, 16), mats.cyanStrip);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(width * 0.32, height + 0.024, depth * 0.22);
    markNoOutline(ring);
    g.add(ring);

    const holoMat = createHologramMaterial({
      map: holoTexture || null,
      color: PALETTE.neonCyan,
      accentColor: PALETTE.neonMagenta,
      opacity: 0.84,
    });
    const holoCard = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.32), holoMat);
    const baseY = height + 0.26;
    holoCard.position.set(width * 0.32, baseY, depth * 0.22);
    holoCard.rotation.y = -0.35;
    markNoOutline(holoCard);
    g.add(holoCard);

    holograms.push({
      mesh: holoCard,
      material: holoMat,
      baseY,
      amp: 0.022,
      speed: 1.85,
      rotSpeed: 0.28,
      baseRotY: -0.35,
      oscillateRot: true,
      phase: 0.6,
    });
  }

  return g;
}

/**
 * Tea-brewing charcoal/electric stove on a low wooden tea stand,
 * topped with a black clay kettle and 3 translucent rising steam planes.
 */
function buildTeaStoveStation(mats, localTex, steamList) {
  const g = new THREE.Group();

  // Low wooden tea stand (茶台)
  const standW = 0.72;
  const standD = 0.56;
  const standH = 0.46;

  const top = new THREE.Mesh(new THREE.BoxGeometry(standW, 0.04, standD), mats.warmWood);
  top.position.y = standH - 0.02;
  g.add(top);

  const lowerShelf = new THREE.Mesh(new THREE.BoxGeometry(standW - 0.08, 0.028, standD - 0.08), mats.darkWood);
  lowerShelf.position.y = 0.14;
  g.add(lowerShelf);

  const legOffsets = [
    [-standW / 2 + 0.045, -standD / 2 + 0.045],
    [standW / 2 - 0.045, -standD / 2 + 0.045],
    [-standW / 2 + 0.045, standD / 2 - 0.045],
    [standW / 2 - 0.045, standD / 2 - 0.045],
  ];
  for (const [lx, lz] of legOffsets) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.052, standH - 0.04, 0.052), mats.darkWood);
    leg.position.set(lx, (standH - 0.04) / 2, lz);
    g.add(leg);
  }

  // Charcoal basket on lower shelf
  const charcoalPot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.09, 0.11, 10),
    mats.bambooWeave
  );
  charcoalPot.position.set(-0.14, 0.205, 0);
  g.add(charcoalPot);

  // Brewing stove body (煮茶小炉)
  const stoveY = standH;
  const stoveBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.16, 0.19, 14),
    mats.darkIron
  );
  stoveBody.position.set(-0.08, stoveY + 0.095, 0.02);
  g.add(stoveBody);

  // Stove brass rim & trivet prongs
  const stoveRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.145, 0.012, 8, 16),
    mats.brassMetal
  );
  stoveRim.rotation.x = Math.PI / 2;
  stoveRim.position.set(-0.08, stoveY + 0.19, 0.02);
  markNoOutline(stoveRim);
  g.add(stoveRim);

  // Glowing warm-orange hearth fire window & top coals (emissiveIntensity: 1.4)
  const hearthWindow = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.075, 0.04),
    mats.emberGlow
  );
  hearthWindow.position.set(-0.08, stoveY + 0.085, 0.158);
  markNoOutline(hearthWindow);
  g.add(hearthWindow);

  const coalBed = new THREE.Mesh(
    new THREE.CylinderGeometry(0.115, 0.115, 0.025, 12),
    mats.emberGlow
  );
  coalBed.position.set(-0.08, stoveY + 0.182, 0.02);
  markNoOutline(coalBed);
  g.add(coalBed);

  // Black clay boiling kettle (黑陶烧水壶)
  const kettle = new THREE.Group();
  kettle.position.set(-0.08, stoveY + 0.195, 0.02);

  const kPts = [
    new THREE.Vector2(0.088, 0),
    new THREE.Vector2(0.122, 0.045),
    new THREE.Vector2(0.115, 0.115),
    new THREE.Vector2(0.068, 0.155),
    new THREE.Vector2(0.062, 0.168),
  ];
  const kettleBody = new THREE.Mesh(new THREE.LatheGeometry(kPts, 14), mats.blackClay);
  addHullOutline(kettleBody, { scale: 1.032 });
  kettle.add(kettleBody);

  const kettleLid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.056, 0.064, 0.022, 12),
    mats.blackClay
  );
  kettleLid.position.y = 0.172;
  kettle.add(kettleLid);

  const lidKnob = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), mats.brassMetal);
  lidKnob.position.y = 0.194;
  markNoOutline(lidKnob);
  kettle.add(lidKnob);

  // Arched copper bail handle
  const bailHandle = new THREE.Mesh(
    new THREE.TorusGeometry(0.105, 0.008, 6, 16, Math.PI),
    mats.brassMetal
  );
  bailHandle.position.y = 0.14;
  markNoOutline(bailHandle);
  kettle.add(bailHandle);

  // Kettle spout
  const spout = new THREE.Mesh(
    new THREE.CylinderGeometry(0.014, 0.026, 0.105, 8),
    mats.blackClay
  );
  spout.position.set(0.115, 0.11, 0);
  spout.rotation.z = -0.82;
  markNoOutline(spout);
  kettle.add(spout);

  g.add(kettle);

  // 3 rising translucent steam planes above the spout (userData.noOutline = true)
  const steamOrigin = new THREE.Vector3(-0.08 + 0.155, stoveY + 0.345, 0.02);
  for (let i = 0; i < 3; i++) {
    const steamMat = new THREE.MeshBasicMaterial({
      map: localTex.steamWisp || null,
      color: 0xfff3e2,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.38), steamMat);
    plane.position.copy(steamOrigin);
    plane.rotation.y = (i / 3) * Math.PI + 0.35;
    markNoOutline(plane);
    g.add(plane);

    steamList.push({
      mesh: plane,
      material: steamMat,
      originY: steamOrigin.y,
      originX: steamOrigin.x,
      originZ: steamOrigin.z,
      phase: i / 3,
      riseHeight: 0.56,
      speed: 0.32 + i * 0.03,
    });
  }

  // Side tea caddy + bamboo scoop on stand
  const caddy = buildCeramicJar(0.068, 0.14, mats.celadon, mats, { withLabel: true });
  caddy.position.set(0.21, standH, -0.10);
  g.add(caddy);

  const cupSmall = buildTeaCup(mats, mats.porcelainWhite);
  cupSmall.position.set(0.20, standH, 0.12);
  g.add(cupSmall);

  return g;
}

/**
 * Three-fold Chinese wooden hollow lattice screen (三折中式木质镂空屏风).
 */
function buildFoldingScreen(mats) {
  const g = new THREE.Group();
  const panelW = 0.54;
  const panelH = 1.78;
  const panelT = 0.036;

  function makePanel() {
    const p = new THREE.Group();
    // Outer vertical stiles
    const stileL = new THREE.Mesh(new THREE.BoxGeometry(0.042, panelH, panelT), mats.darkWood);
    stileL.position.set(-panelW / 2 + 0.021, panelH / 2, 0);
    const stileR = stileL.clone();
    stileR.position.x = panelW / 2 - 0.021;
    p.add(stileL, stileR);

    // Top, middle, bottom rails
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(panelW, 0.046, panelT), mats.darkWood);
    topRail.position.y = panelH - 0.023;
    const midRail = new THREE.Mesh(new THREE.BoxGeometry(panelW, 0.04, panelT), mats.darkWood);
    midRail.position.y = 0.54;
    const botRail = new THREE.Mesh(new THREE.BoxGeometry(panelW, 0.046, panelT), mats.darkWood);
    botRail.position.y = 0.045;
    p.add(topRail, midRail, botRail);

    // Solid warm-wood lower kick panel
    const lowerKick = new THREE.Mesh(
      new THREE.BoxGeometry(panelW - 0.084, 0.45, panelT * 0.55),
      mats.warmWood
    );
    lowerKick.position.y = 0.295;
    p.add(lowerKick);

    // Upper carved Chinese geometric lattice (hollow openwork)
    const latticeYMin = 0.56;
    const latticeYMax = panelH - 0.05;
    const latticeH = latticeYMax - latticeYMin;

    // 3 vertical muntins
    for (let i = -1; i <= 1; i++) {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.018, latticeH, panelT * 0.45),
        mats.lightWood
      );
      bar.position.set(i * 0.115, latticeYMin + latticeH / 2, 0);
      markNoOutline(bar);
      p.add(bar);
    }
    // 5 horizontal muntins
    for (let j = 1; j <= 5; j++) {
      const y = latticeYMin + (latticeH / 6) * j;
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(panelW - 0.084, 0.018, panelT * 0.45),
        mats.lightWood
      );
      bar.position.set(0, y, 0);
      markNoOutline(bar);
      p.add(bar);
    }

    // Center decorative wooden medallion frame
    const medallion = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.22, panelT * 0.65),
      mats.warmWood
    );
    medallion.position.set(0, 1.18, 0);
    markNoOutline(medallion);
    p.add(medallion);

    return p;
  }

  const centerPanel = makePanel();
  g.add(centerPanel);

  // Left wing hinged inward
  const leftPivot = new THREE.Group();
  leftPivot.position.set(-panelW / 2, 0, 0);
  leftPivot.rotation.y = 0.46;
  const leftPanel = makePanel();
  leftPanel.position.x = -panelW / 2;
  leftPivot.add(leftPanel);
  g.add(leftPivot);

  // Right wing hinged inward
  const rightPivot = new THREE.Group();
  rightPivot.position.set(panelW / 2, 0, 0);
  rightPivot.rotation.y = -0.42;
  const rightPanel = makePanel();
  rightPanel.position.x = panelW / 2;
  rightPivot.add(rightPanel);
  g.add(rightPivot);

  return g;
}

/**
 * Tall Chinese Bogu curio/bookcase packed with scrolls, thread-bound books,
 * celadon vases, tea canisters, and embedded cyan LED display strips.
 */
function buildBoguBookcase(mats, rng) {
  const g = new THREE.Group();
  const W = 2.40;
  const H = 2.34;
  const D = 0.46;

  // Back panel
  const back = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.036), mats.darkWood);
  back.position.set(0, H / 2, -D / 2 + 0.018);
  g.add(back);

  // Base plinth & top cornice
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(W + 0.04, 0.14, D + 0.02), mats.darkWood);
  plinth.position.set(0, 0.07, 0);
  g.add(plinth);

  const cornice = new THREE.Mesh(new THREE.BoxGeometry(W + 0.08, 0.07, D + 0.05), mats.darkWood);
  cornice.position.set(0, H - 0.035, 0.01);
  g.add(cornice);

  // Side uprights + 2 inner bay dividers
  const xCols = [-W / 2 + 0.03, -W / 6, W / 6, W / 2 - 0.03];
  for (const xc of xCols) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.052, H - 0.14, D), mats.warmWood);
    col.position.set(xc, 0.14 + (H - 0.14) / 2, 0);
    g.add(col);
  }

  // Horizontal shelf levels
  const shelfYs = [0.58, 1.04, 1.48, 1.90];
  for (const sy of shelfYs) {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(W - 0.06, 0.036, D - 0.03), mats.warmWood);
    shelf.position.set(0, sy, 0.01);
    g.add(shelf);
  }

  // Lower cabinet doors (bottom tier y ∈ [0.14, 0.58])
  for (let i = 0; i < 3; i++) {
    const cx = -W / 3 + i * (W / 3);
    const door = new THREE.Mesh(new THREE.BoxGeometry(W / 3 - 0.08, 0.40, 0.028), mats.darkWood);
    door.position.set(cx, 0.36, D / 2 - 0.018);
    g.add(door);

    const handle = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), mats.brassMetal);
    handle.position.set(cx + 0.05, 0.36, D / 2 + 0.008);
    markNoOutline(handle);
    g.add(handle);
  }

  // Embedded blue/cyan cool-light LED strips along inner frame edges (发光陈列柜)
  const stripLeft = new THREE.Mesh(new THREE.BoxGeometry(0.016, H - 0.72, 0.016), mats.cyanStrip);
  stripLeft.position.set(-W / 2 + 0.062, 1.42, D / 2 - 0.022);
  markNoOutline(stripLeft);
  const stripRight = stripLeft.clone();
  stripRight.position.x = W / 2 - 0.062;
  const stripTop = new THREE.Mesh(new THREE.BoxGeometry(W - 0.12, 0.016, 0.016), mats.cyanStrip);
  stripTop.position.set(0, H - 0.082, D / 2 - 0.022);
  markNoOutline(stripTop);
  const stripMid = new THREE.Mesh(new THREE.BoxGeometry(W - 0.12, 0.012, 0.014), mats.cyanStrip);
  stripMid.position.set(0, 1.462, D / 2 - 0.024);
  markNoOutline(stripMid);
  g.add(stripLeft, stripRight, stripTop, stripMid);

  // Populate shelves with rich curio items:
  // Bay 0 (left), Bay 1 (center), Bay 2 (right)
  const bayCenters = [-W / 3, 0, W / 3];

  // Shelf 0 (y = 0.60): Large tea canisters & ceramic jars
  bayCenters.forEach((bx, bIdx) => {
    for (let k = -1; k <= 1; k++) {
      const mat = mats.jarPalette[(bIdx * 2 + k + 4) % mats.jarPalette.length];
      const jar = buildCeramicJar(0.085 + rng() * 0.02, 0.24 + rng() * 0.08, mat, mats, {
        withLabel: true,
      });
      jar.position.set(bx + k * 0.22, 0.598, 0.03);
      g.add(jar);
    }
  });

  // Shelf 1 (y = 1.06): Stacked thread-bound ancient books (线装古籍) + celadon vases
  const bookColors = [0x264366, 0x6b2f2a, 0x3b5848, 0x4d3a5c];
  for (let b = 0; b < 3; b++) {
    const bx = bayCenters[b];
    if (b !== 1) {
      // Horizontal stack of thread-bound books
      for (let s = 0; s < 5; s++) {
        const bookMat = createToonMaterial({
          color: bookColors[(b + s) % bookColors.length],
          shadeColor: PALETTE.coolShade,
          shadeStrength: 0.55,
          wetness: 0.04,
        });
        const book = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.036, 0.18), bookMat);
        book.position.set(bx - 0.14 + (rng() - 0.5) * 0.02, 1.076 + s * 0.038, 0.04);
        book.rotation.y = (rng() - 0.5) * 0.12;
        markNoOutline(book);
        g.add(book);
      }
      // Standing vase beside books
      const vase = buildCeramicJar(0.072, 0.27, b === 0 ? mats.celadon : mats.cobaltGlaze, mats, {
        withLabel: false,
      });
      vase.position.set(bx + 0.18, 1.058, 0.04);
      g.add(vase);
    } else {
      // Center bay: brush/scroll cylinder holding rolled calligraphy scrolls (卷轴画筒)
      const cyl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.088, 0.082, 0.22, 12),
        mats.darkWood
      );
      cyl.position.set(bx - 0.12, 1.168, 0.04);
      g.add(cyl);

      for (let sc = 0; sc < 4; sc++) {
        const scroll = new THREE.Mesh(
          new THREE.CylinderGeometry(0.02, 0.02, 0.34, 8),
          sc % 2 === 0 ? mats.paperWarm : mats.creamFabric
        );
        scroll.position.set(bx - 0.12 + (sc - 1.5) * 0.026, 1.24, 0.04 + ((sc % 2) - 0.5) * 0.03);
        scroll.rotation.z = (sc - 1.5) * 0.11;
        markNoOutline(scroll);
        g.add(scroll);
      }

      const centerTeapot = buildTeapot(1.15, mats.celadon, mats);
      centerTeapot.position.set(bx + 0.16, 1.058, 0.04);
      g.add(centerTeapot);
    }
  }

  // Shelf 2 (y = 1.50): Vertical ancient book row + porcelain bowls + tall celadon bottle
  bayCenters.forEach((bx, bIdx) => {
    if (bIdx === 0) {
      for (let i = 0; i < 6; i++) {
        const bMat = createToonMaterial({
          color: bookColors[i % bookColors.length],
          shadeColor: PALETTE.coolShade,
          wetness: 0.04,
        });
        const bk = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.24 + (i % 2) * 0.03, 0.18), bMat);
        bk.position.set(bx - 0.22 + i * 0.052, 1.62, 0.04);
        markNoOutline(bk);
        g.add(bk);
      }
      const miniJar = buildCeramicJar(0.064, 0.17, mats.ochreGlaze, mats);
      miniJar.position.set(bx + 0.20, 1.498, 0.04);
      g.add(miniJar);
    } else if (bIdx === 1) {
      const tallVase = buildCeramicJar(0.082, 0.31, mats.celadon, mats, { withLabel: false });
      tallVase.position.set(bx, 1.498, 0.03);
      g.add(tallVase);

      const smallL = buildCeramicJar(0.058, 0.16, mats.plumGlaze, mats, { withLabel: true });
      smallL.position.set(bx - 0.21, 1.498, 0.04);
      const smallR = buildCeramicJar(0.058, 0.18, mats.terracottaClay, mats, { withLabel: true });
      smallR.position.set(bx + 0.21, 1.498, 0.04);
      g.add(smallL, smallR);
    } else {
      // Rolled scrolls lying horizontally + tea tins
      for (let r = 0; r < 3; r++) {
        const roll = new THREE.Mesh(
          new THREE.CylinderGeometry(0.028, 0.028, 0.30, 8),
          r === 1 ? mats.redLabel : mats.paperWarm
        );
        roll.rotation.z = Math.PI / 2;
        roll.position.set(bx - 0.08, 1.526 + (r === 2 ? 0.048 : 0), 0.02 + (r % 2) * 0.06);
        markNoOutline(roll);
        g.add(roll);
      }
      const tin = buildCeramicJar(0.065, 0.22, mats.cobaltGlaze, mats);
      tin.position.set(bx + 0.20, 1.498, 0.03);
      g.add(tin);
    }
  });

  // Top Shelf 3 (y = 1.92): Display bowls & tall canisters visible from hero angle
  bayCenters.forEach((bx, bIdx) => {
    const jarL = buildCeramicJar(0.076, 0.25, mats.jarPalette[(bIdx + 1) % mats.jarPalette.length], mats);
    jarL.position.set(bx - 0.16, 1.918, 0.03);
    const jarR = buildCeramicJar(0.068, 0.21, mats.jarPalette[(bIdx + 3) % mats.jarPalette.length], mats);
    jarR.position.set(bx + 0.16, 1.918, 0.03);
    g.add(jarL, jarR);
  });

  return g;
}

/**
 * Wooden oil-paper umbrella stand holding 2 folded colorful oil-paper umbrellas.
 */
function buildUmbrellaStand(mats) {
  const g = new THREE.Group();

  // Slatted wooden barrel
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.135, 0.56, 12),
    mats.warmWood
  );
  barrel.position.y = 0.28;
  g.add(barrel);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.158, 0.012, 6, 14), mats.darkWood);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.555;
  markNoOutline(rim);
  g.add(rim);

  // Two brass hoops
  for (const hy of [0.16, 0.42]) {
    const hoop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.148 + hy * 0.04, 0.146 + hy * 0.04, 0.026, 12, 1, true),
      mats.brassMetal
    );
    hoop.position.y = hy;
    markNoOutline(hoop);
    g.add(hoop);
  }

  // Two folded colorful oil-paper umbrellas leaning inside
  const umbrellaSpecs = [
    { color: PALETTE.umbrellaRed, accent: 0xf2c96b, ox: -0.04, oz: 0.02, rx: 0.14, rz: 0.18 },
    { color: 0x2f6c8a, accent: 0xe6d6b0, ox: 0.045, oz: -0.02, rx: -0.12, rz: -0.16 },
  ];

  for (const spec of umbrellaSpecs) {
    const u = new THREE.Group();
    u.position.set(spec.ox, 0.26, spec.oz);
    u.rotation.set(spec.rx, 0, spec.rz);

    const canopyMat = createToonMaterial({
      color: spec.color,
      shadeColor: PALETTE.warmShade,
      wetness: 0.16,
    });
    const bandMat = createToonMaterial({
      color: spec.accent,
      shadeColor: PALETTE.warmShade,
      wetness: 0.1,
    });

    const folded = new THREE.Mesh(new THREE.ConeGeometry(0.046, 0.62, 10), canopyMat);
    folded.position.y = 0.36;
    folded.rotation.x = Math.PI; // Tapered downward into barrel
    markNoOutline(folded);
    u.add(folded);

    const paintBand = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.030, 0.08, 10), bandMat);
    paintBand.position.y = 0.46;
    markNoOutline(paintBand);
    u.add(paintBand);

    // Bamboo handle sticking up
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.28, 8), mats.lightWood);
    shaft.position.y = 0.72;
    markNoOutline(shaft);
    u.add(shaft);

    const handleHook = new THREE.Mesh(
      new THREE.TorusGeometry(0.028, 0.010, 6, 10, Math.PI),
      mats.darkWood
    );
    handleHook.position.set(0.028, 0.85, 0);
    markNoOutline(handleHook);
    u.add(handleHook);

    g.add(u);
  }

  return g;
}

/**
 * Lush indoor potted plant (parlor bamboo/palm in a ceramic planter).
 */
function buildIndoorPlant(mats, scale = 1.0) {
  const g = new THREE.Group();

  const planter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21 * scale, 0.15 * scale, 0.34 * scale, 10),
    mats.celadon
  );
  planter.position.y = 0.17 * scale;
  g.add(planter);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.205 * scale, 0.018 * scale, 6, 12),
    mats.celadon
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.34 * scale;
  markNoOutline(rim);
  g.add(rim);

  const soil = new THREE.Mesh(new THREE.CircleGeometry(0.19 * scale, 10), mats.darkWood);
  soil.rotation.x = -Math.PI / 2;
  soil.position.y = 0.33 * scale;
  markNoOutline(soil);
  g.add(soil);

  // Stems & layered leaf fronds
  const stemCount = 5;
  for (let i = 0; i < stemCount; i++) {
    const angle = (i / stemCount) * Math.PI * 2 + 0.3;
    const h = (0.58 + (i % 3) * 0.16) * scale;
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.011 * scale, 0.016 * scale, h, 6),
      mats.foliage
    );
    stem.position.set(
      Math.cos(angle) * 0.05 * scale,
      0.32 * scale + h / 2,
      Math.sin(angle) * 0.05 * scale
    );
    stem.rotation.z = -Math.cos(angle) * 0.18;
    stem.rotation.x = Math.sin(angle) * 0.18;
    markNoOutline(stem);
    g.add(stem);

    // 3 stylized leaf blades per stem
    for (let lf = 0; lf < 3; lf++) {
      const leafAngle = angle + (lf - 1) * 0.72;
      const leaf = new THREE.Mesh(
        new THREE.ConeGeometry(0.068 * scale, 0.30 * scale, 4),
        lf % 2 === 0 ? mats.foliageBright : mats.foliage
      );
      leaf.scale.set(1.0, 1.0, 0.22);
      leaf.position.set(
        Math.cos(leafAngle) * 0.14 * scale,
        0.34 * scale + h * (0.68 + lf * 0.12),
        Math.sin(leafAngle) * 0.14 * scale
      );
      leaf.rotation.y = -leafAngle;
      leaf.rotation.z = -0.82 - lf * 0.12;
      markNoOutline(leaf);
      g.add(leaf);
    }
  }

  return g;
}

/**
 * Suspended warm amber paper lantern (emissiveIntensity: 1.35).
 */
function buildPaperLantern(dropLength, mats, lanternList, phase = 0) {
  const pivot = new THREE.Group();

  // Suspension cord
  const cord = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, dropLength, 6),
    mats.darkIron
  );
  cord.position.y = -dropLength / 2;
  markNoOutline(cord);
  pivot.add(cord);

  const lanternY = -dropLength - 0.17;

  // Top & bottom dark-wood caps
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.105, 0.04, 12), mats.darkWood);
  topCap.position.y = lanternY + 0.175;
  pivot.add(topCap);

  const botCap = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.075, 0.036, 12), mats.darkWood);
  botCap.position.y = lanternY - 0.175;
  pivot.add(botCap);

  // Glowing warm paper body (dedicated material per lantern for independent breathing)
  const glowMat = createToonMaterial({
    color: 0xffd180,
    emissive: 0xff9b38,
    emissiveIntensity: 1.35,
    shadeColor: 0x8f4616,
    shadeStrength: 0.35,
    wetness: 0.0,
  });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 10), glowMat);
  body.scale.set(0.92, 1.05, 0.92);
  body.position.y = lanternY;
  markNoOutline(body);
  pivot.add(body);

  // Subtle horizontal bamboo rib bands
  for (const ry of [-0.07, 0.0, 0.07]) {
    const rScale = ry === 0 ? 0.168 : 0.154;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(rScale, 0.006, 5, 14), mats.darkWood);
    rib.rotation.x = Math.PI / 2;
    rib.position.y = lanternY + ry;
    markNoOutline(rib);
    pivot.add(rib);
  }

  // Hanging red silk tassel
  const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.022, 0.13, 8), mats.redLabel);
  tassel.position.y = lanternY - 0.255;
  markNoOutline(tassel);
  pivot.add(tassel);

  lanternList.push({
    pivot,
    glowMat,
    baseIntensity: 1.35,
    phase,
    swayAmp: 0.032,
  });

  return pivot;
}

/**
 * Ornate suspended hexagonal Chinese palace lantern (六角宫灯, emissiveIntensity: 1.35).
 */
function buildHexPalaceLantern(dropLength, mats, lanternList) {
  const pivot = new THREE.Group();

  const cord = new THREE.Mesh(
    new THREE.CylinderGeometry(0.01, 0.01, dropLength, 6),
    mats.brassMetal
  );
  cord.position.y = -dropLength / 2;
  markNoOutline(cord);
  pivot.add(cord);

  const cy = -dropLength - 0.23;

  // Hexagonal upturned roof canopy & base collar
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.11, 6), mats.darkWood);
  roof.position.y = cy + 0.21;
  pivot.add(roof);

  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), mats.brassMetal);
  finial.position.y = cy + 0.275;
  markNoOutline(finial);
  pivot.add(finial);

  const baseHex = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.06, 6), mats.darkWood);
  baseHex.position.y = cy - 0.20;
  pivot.add(baseHex);

  // Glowing silk hexagonal core
  const glowMat = createToonMaterial({
    color: 0xffe09e,
    emissive: 0xffa43c,
    emissiveIntensity: 1.35,
    shadeColor: 0x8a4515,
    shadeStrength: 0.3,
    wetness: 0.0,
  });

  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.175, 0.34, 6), glowMat);
  core.position.y = cy;
  markNoOutline(core);
  pivot.add(core);

  // 6 carved wooden vertical struts + upturned corner tassels
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.36, 0.022), mats.darkWood);
    strut.position.set(Math.cos(a) * 0.205, cy, Math.sin(a) * 0.205);
    strut.rotation.y = -a;
    markNoOutline(strut);
    pivot.add(strut);

    // Corner eave horn
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.055, 5), mats.brassMetal);
    horn.position.set(Math.cos(a) * 0.29, cy + 0.175, Math.sin(a) * 0.29);
    horn.rotation.z = -Math.cos(a) * 0.6;
    horn.rotation.x = Math.sin(a) * 0.6;
    markNoOutline(horn);
    pivot.add(horn);
  }

  // Center red tassel
  const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.032, 0.18, 8), mats.redLabel);
  tassel.position.y = cy - 0.31;
  markNoOutline(tassel);
  pivot.add(tassel);

  lanternList.push({
    pivot,
    glowMat,
    baseIntensity: 1.35,
    phase: 1.9,
    swayAmp: 0.024,
  });

  return pivot;
}

/**
 * Cyber-style compact speaker with animated LED spectrum bars (赛博风小型音响).
 */
function buildCyberSpeaker(mats, spectrumBars) {
  const g = new THREE.Group();

  const casing = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.34), mats.darkIron);
  casing.position.y = 0.11;
  g.add(casing);

  // Subtle cyan trim frame
  const topTrim = new THREE.Mesh(new THREE.BoxGeometry(0.246, 0.012, 0.346), mats.cyanStrip);
  topTrim.position.y = 0.214;
  markNoOutline(topTrim);
  g.add(topTrim);

  // Front grille face (facing -X toward the tea room)
  const woofer = new THREE.Mesh(new THREE.TorusGeometry(0.054, 0.010, 6, 14), mats.brassMetal);
  woofer.rotation.y = Math.PI / 2;
  woofer.position.set(-0.123, 0.105, -0.065);
  markNoOutline(woofer);
  g.add(woofer);

  const tweeter = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.007, 6, 12), mats.cyanStrip);
  tweeter.rotation.y = Math.PI / 2;
  tweeter.position.set(-0.123, 0.145, 0.085);
  markNoOutline(tweeter);
  g.add(tweeter);

  // 8 animated glowing LED spectrum bars on the front panel
  const barColors = [
    PALETTE.neonCyan,
    PALETTE.neonCyan,
    0x56f5d2,
    0x7b96ff,
    PALETTE.neonViolet,
    PALETTE.neonMagenta,
    PALETTE.warmGold,
    PALETTE.neonCyan,
  ];
  const barCount = 8;
  for (let i = 0; i < barCount; i++) {
    const barMat = new THREE.MeshBasicMaterial({ color: barColors[i] });
    barMat.color.multiplyScalar(1.3);
    const barGeo = new THREE.BoxGeometry(0.008, 0.072, 0.013);
    // Anchor geometry bottom at y = 0 so scale.y grows upward cleanly
    barGeo.translate(0, 0.036, 0);
    const bar = new THREE.Mesh(barGeo, barMat);
    bar.position.set(-0.124, 0.026, -0.02 + i * 0.021);
    markNoOutline(bar);
    g.add(bar);

    spectrumBars.push({
      mesh: bar,
      freq: 2.8 + i * 0.75,
      phase: i * 0.92,
      minScale: 0.22,
      maxScale: 1.05,
    });
  }

  return g;
}

/**
 * Woven bamboo dried-goods basket mounded with colorful tea leaves or dried fruit chunks.
 */
function buildBambooGoodsBasket(radius, height, fillColor, mats, rng) {
  const g = new THREE.Group();

  const basket = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius * 0.78, height, 12),
    mats.bambooWeave
  );
  basket.position.y = height / 2;
  g.add(basket);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.011, 6, 14), mats.warmWood);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = height;
  markNoOutline(rim);
  g.add(rim);

  // Mound of dried goods / colorful tea leaves
  const fillMat = createToonMaterial({
    color: fillColor,
    shadeColor: PALETTE.warmShade,
    shadeStrength: 0.52,
    wetness: 0.06,
  });

  const mound = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 0.88, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.52),
    fillMat
  );
  mound.scale.set(1, 0.52, 1);
  mound.position.y = height * 0.88;
  markNoOutline(mound);
  g.add(mound);

  // Chunky tea-leaf / dried-fruit nuggets on top for rich stylized texture
  const nuggetMat = createToonMaterial({
    color: new THREE.Color(fillColor).offsetHSL(0.03, 0.08, 0.1),
    shadeColor: PALETTE.warmShade,
    wetness: 0.05,
  });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + rng() * 0.4;
    const dist = radius * (0.2 + rng() * 0.45);
    const nugget = new THREE.Mesh(new THREE.DodecahedronGeometry(radius * 0.18, 0), nuggetMat);
    nugget.position.set(
      Math.cos(a) * dist,
      height + radius * (0.14 + (1 - dist / radius) * 0.24),
      Math.sin(a) * dist
    );
    nugget.rotation.set(rng() * 3, rng() * 3, rng() * 3);
    markNoOutline(nugget);
    g.add(nugget);
  }

  return g;
}

/**
 * Stacked blue-and-white porcelain bowls (叠放的青花瓷碗).
 */
function buildPorcelainBowlStack(count, mats) {
  const g = new THREE.Group();
  for (let i = 0; i < count; i++) {
    const bowl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.040, 0.048, 12),
      mats.blueWhitePorcelain
    );
    bowl.position.y = 0.024 + i * 0.032;
    markNoOutline(bowl);
    g.add(bowl);
  }
  return g;
}

/**
 * Colorful packaged tea bricks (彩色茶砖包装小物).
 */
function buildTeaBrickStack(mats, colorHex) {
  const g = new THREE.Group();
  const wrapMat = createToonMaterial({
    color: colorHex,
    shadeColor: PALETTE.warmShade,
    wetness: 0.08,
  });
  for (let i = 0; i < 3; i++) {
    const brick = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.042, 0.10), wrapMat);
    brick.position.set((i % 2) * 0.01 - 0.005, 0.021 + i * 0.043, 0);
    brick.rotation.y = (i - 1) * 0.06;
    markNoOutline(brick);
    g.add(brick);

    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.044, 0.104), mats.brassMetal);
    ribbon.position.copy(brick.position);
    ribbon.rotation.copy(brick.rotation);
    markNoOutline(ribbon);
    g.add(ribbon);
  }
  return g;
}

/**
 * Wooden hanging/standing price tag (挂牌木牌).
 */
function buildWoodenPriceTag(mats) {
  const g = new THREE.Group();
  const foot = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.016, 0.05), mats.darkWood);
  foot.position.y = 0.008;
  markNoOutline(foot);
  g.add(foot);

  const board = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.11, 0.012), mats.lightWood);
  board.position.set(0, 0.068, 0);
  board.rotation.x = -0.18;
  markNoOutline(board);
  g.add(board);

  const label = new THREE.Mesh(new THREE.PlaneGeometry(0.048, 0.082), mats.paperWarm);
  label.position.set(0, 0.068, 0.008);
  label.rotation.x = -0.18;
  markNoOutline(label);
  g.add(label);

  return g;
}

/**
 * Swaying cloth tea banner ("茶 / 茗") hung from a wooden dowel with two hinged cloth segments
 * for smooth breeze motion.
 */
function buildTeaClothBanner(width, height, bannerTex, mats, bannerList, phase = 0) {
  const root = new THREE.Group();

  // Horizontal wooden hanging dowel + brass end caps
  const dowel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.014, 0.014, width + 0.08, 8),
    mats.darkWood
  );
  dowel.rotation.z = Math.PI / 2;
  markNoOutline(dowel);
  root.add(dowel);

  // Two hanging cords above dowel
  for (const sx of [-width * 0.36, width * 0.36]) {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.18, 5), mats.darkIron);
    cord.position.set(sx, 0.09, 0);
    markNoOutline(cord);
    root.add(cord);
  }

  const clothMat = createToonMaterial({
    color: 0xffffff,
    map: bannerTex || null,
    emissive: 0x1d2d44,
    emissiveIntensity: 0.25,
    shadeColor: PALETTE.coolShade,
    shadeStrength: 0.42,
    wetness: 0.06,
    side: THREE.DoubleSide,
  });

  // Upper hinged cloth half (UVs v ∈ [0.5, 1.0])
  const upperPivot = new THREE.Group();
  upperPivot.position.y = -0.012;
  root.add(upperPivot);

  const upperGeo = new THREE.PlaneGeometry(width, height * 0.52);
  upperGeo.translate(0, -height * 0.26, 0);
  const uUv = upperGeo.attributes.uv;
  for (let i = 0; i < uUv.count; i++) {
    uUv.setY(i, 0.48 + uUv.getY(i) * 0.52);
  }
  const upperMesh = new THREE.Mesh(upperGeo, clothMat);
  markNoOutline(upperMesh);
  upperPivot.add(upperMesh);

  // Lower fluttering cloth half (UVs v ∈ [0.0, 0.48])
  const lowerPivot = new THREE.Group();
  lowerPivot.position.y = -height * 0.52;
  upperPivot.add(lowerPivot);

  const lowerGeo = new THREE.PlaneGeometry(width, height * 0.48);
  lowerGeo.translate(0, -height * 0.24, 0);
  const lUv = lowerGeo.attributes.uv;
  for (let i = 0; i < lUv.count; i++) {
    lUv.setY(i, lUv.getY(i) * 0.48);
  }
  const lowerMesh = new THREE.Mesh(lowerGeo, clothMat);
  markNoOutline(lowerMesh);
  lowerPivot.add(lowerMesh);

  // Bottom hem bar weight
  const hemBar = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, width, 6), mats.warmWood);
  hemBar.rotation.z = Math.PI / 2;
  hemBar.position.y = -height * 0.48;
  markNoOutline(hemBar);
  lowerPivot.add(hemBar);

  bannerList.push({
    upperPivot,
    lowerPivot,
    phase,
  });

  return root;
}

/**
 * Tiny floating holographic teacup + saucer + orbiting ring projection (悬浮全息茶盏投影).
 */
function buildHoloTeacupProjection(mats, holograms) {
  const g = new THREE.Group();

  // Countertop holo emitter puck
  const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.088, 0.026, 14), mats.darkIron);
  puck.position.y = 0.013;
  g.add(puck);

  const emitRing = new THREE.Mesh(new THREE.RingGeometry(0.036, 0.058, 18), mats.cyanStrip);
  emitRing.rotation.x = -Math.PI / 2;
  emitRing.position.y = 0.028;
  markNoOutline(emitRing);
  g.add(emitRing);

  const holoMat = createHologramMaterial({
    map: null,
    color: PALETTE.neonCyan,
    accentColor: PALETTE.neonMagenta,
    opacity: 0.80,
  });

  const floatGroup = new THREE.Group();
  const baseY = 0.24;
  floatGroup.position.y = baseY;
  markNoOutline(floatGroup);
  g.add(floatGroup);

  // Translucent holographic saucer
  const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.068, 0.018, 16), holoMat);
  saucer.position.y = -0.04;
  markNoOutline(saucer);
  floatGroup.add(saucer);

  // Translucent holographic teacup (lathe)
  const cupPts = [
    new THREE.Vector2(0.045, -0.03),
    new THREE.Vector2(0.074, 0.015),
    new THREE.Vector2(0.084, 0.068),
    new THREE.Vector2(0.076, 0.072),
    new THREE.Vector2(0.066, 0.022),
  ];
  const cup = new THREE.Mesh(new THREE.LatheGeometry(cupPts, 16), holoMat);
  markNoOutline(cup);
  floatGroup.add(cup);

  // Floating decorative holo halo ring
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.007, 6, 20), holoMat);
  halo.rotation.x = Math.PI * 0.42;
  halo.position.y = 0.04;
  markNoOutline(halo);
  floatGroup.add(halo);

  holograms.push({
    mesh: floatGroup,
    material: holoMat,
    baseY,
    amp: 0.032,
    speed: 2.1,
    rotSpeed: 0.65,
    baseRotY: 0,
    oscillateRot: false,
    phase: 2.2,
  });

  return g;
}

/**
 * Multi-tier double-sided open wooden curio/goods rack (阶梯状多宝陈列架).
 */
function buildOpenDisplayRack(lengthZ, widthX, height, mats, rng, { includeCyanStrip = true } = {}) {
  const g = new THREE.Group();

  // 4 corner posts + center pair
  const xHalf = widthX / 2 - 0.028;
  const zHalf = lengthZ / 2 - 0.032;
  const zPosts = [-zHalf, 0, zHalf];
  for (const zp of zPosts) {
    for (const xp of [-xHalf, xHalf]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.046, height, 0.046), mats.darkWood);
      post.position.set(xp, height / 2, zp);
      g.add(post);
    }
  }

  // Stepped shelf tiers (wider lower tiers, slightly narrower upper tiers for clear sightlines)
  const tiers = [
    { y: 0.16, w: widthX },
    { y: 0.60, w: widthX * 0.96 },
    { y: 1.04, w: widthX * 0.90 },
    { y: 1.46, w: widthX * 0.84 },
  ];

  for (const t of tiers) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(t.w, 0.032, lengthZ - 0.04), mats.warmWood);
    plank.position.y = t.y;
    g.add(plank);
  }

  // Top decorative cornice rail
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(widthX * 0.86, 0.044, lengthZ + 0.04), mats.darkWood);
  topRail.position.y = height - 0.022;
  g.add(topRail);

  if (includeCyanStrip) {
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(0.012, 0.012, lengthZ - 0.14),
      mats.cyanStrip
    );
    strip.position.set(-widthX / 2 + 0.015, 1.022, 0);
    markNoOutline(strip);
    g.add(strip);
  }

  // Pack shelves with colorful traditional tea-shop goods
  const basketFillColors = [0x4c8a4f, 0xd8a238, 0xb84638, 0x739c58, 0xc8743c];
  const brickColors = [0xb84336, 0x3b7a68, 0x345582, 0xc48b35];

  const slots = Math.max(4, Math.floor(lengthZ / 0.42));
  for (let tIdx = 0; tIdx < tiers.length; tIdx++) {
    const tierY = tiers[tIdx].y + 0.016;
    for (let s = 0; s < slots; s++) {
      const zPos = -lengthZ * 0.42 + (s / (slots - 1)) * (lengthZ * 0.84);
      const xJitter = (rng() - 0.5) * 0.06;
      const choice = (tIdx * 3 + s) % 5;

      if (choice === 0) {
        const jarMat = mats.jarPalette[(tIdx + s) % mats.jarPalette.length];
        const jar = buildCeramicJar(0.072 + rng() * 0.026, 0.19 + rng() * 0.10, jarMat, mats, {
          withLabel: true,
        });
        jar.position.set(xJitter, tierY, zPos);
        g.add(jar);
      } else if (choice === 1) {
        const bsk = buildBambooGoodsBasket(
          0.115,
          0.10,
          basketFillColors[(tIdx + s) % basketFillColors.length],
          mats,
          rng
        );
        bsk.position.set(xJitter, tierY, zPos);
        g.add(bsk);
      } else if (choice === 2) {
        const bricks = buildTeaBrickStack(mats, brickColors[(tIdx + s) % brickColors.length]);
        bricks.position.set(xJitter, tierY, zPos);
        bricks.rotation.y = Math.PI / 2 + (rng() - 0.5) * 0.2;
        g.add(bricks);
      } else if (choice === 3) {
        const bowls = buildPorcelainBowlStack(3 + (s % 2), mats);
        bowls.position.set(xJitter, tierY, zPos);
        g.add(bowls);
      } else {
        const tray = buildWoodenTray(0.24, 0.28, mats);
        tray.position.set(xJitter, tierY, zPos);
        g.add(tray);

        const miniJar = buildCeramicJar(
          0.056,
          0.145,
          mats.jarPalette[(s + 2) % mats.jarPalette.length],
          mats
        );
        miniJar.position.set(xJitter, tierY + 0.016, zPos - 0.05);
        g.add(miniJar);

        const tag = buildWoodenPriceTag(mats);
        tag.position.set(xJitter, tierY + 0.016, zPos + 0.07);
        tag.rotation.y = Math.PI / 2;
        g.add(tag);
      }
    }
  }

  return g;
}

// ---------- Main Export ----------

export function createInteriorTeaHouse({ textures = {} } = {}) {
  const rng = createRng(20261128);
  const localTex = createInteriorTextures();
  const mats = createMaterialKit(textures, localTex);

  const group = new THREE.Group();
  group.name = 'InteriorTeaHouse';

  // Animated target registries
  const lanterns = [];
  const flickerPanels = [];
  const holograms = [];
  const spectrumBars = [];
  const steamPlanes = [];
  const clothBanners = [];

  // =========================================================================
  // 1. NORTH MAIN HALL ("听雨茶寮") — strictly x ∈ [-6.1, 1.3], z ∈ [-6.4, -1.9]
  // =========================================================================
  const mainHallGroup = new THREE.Group();
  mainHallGroup.name = 'MainHallInterior';
  mainHallGroup.position.y = FLOOR_Y;
  group.add(mainHallGroup);

  // 1A. Primary & Secondary Low Wooden Tea Tables + Floor Cushions
  const table1 = buildLowTeaTable(1.38, 0.86, 0.42, mats, {
    hasSmallHolo: true,
    holoTexture: textures.holoTeaMenu || null,
    holograms,
  });
  table1.name = 'MainTeaTablePrimary';
  table1.position.set(-3.36, 0, -3.28);
  mainHallGroup.add(table1);

  const table1Cushions = [
    [-3.78, -2.52, 0],
    [-2.92, -2.52, 1],
    [-3.36, -4.04, 2],
  ];
  for (const [cx, cz, ci] of table1Cushions) {
    const c = buildFloorCushion(mats, ci);
    c.position.set(cx, 0, cz);
    mainHallGroup.add(c);
  }

  const table2 = buildLowTeaTable(1.20, 0.78, 0.40, mats);
  table2.name = 'MainTeaTableSecondary';
  table2.position.set(-1.46, 0, -3.38);
  mainHallGroup.add(table2);

  const table2Cushions = [
    [-1.68, -2.66, 3],
    [-1.12, -2.68, 0],
    [-1.46, -4.10, 1],
  ];
  for (const [cx, cz, ci] of table2Cushions) {
    const c = buildFloorCushion(mats, ci);
    c.position.set(cx, 0, cz);
    mainHallGroup.add(c);
  }

  // 1B. Tea-Brewing Stove & Side Tea Station (煮茶小炉与茶台 + 上升蒸汽)
  const teaStove = buildTeaStoveStation(mats, localTex, steamPlanes);
  teaStove.name = 'TeaBrewingStoveStation';
  teaStove.position.set(-4.68, 0, -3.02);
  teaStove.rotation.y = 0.22;
  mainHallGroup.add(teaStove);

  // 1C. Three-Panel Carved Wooden Folding Screen (三折中式木质镂空屏风)
  const foldingScreen = buildFoldingScreen(mats);
  foldingScreen.name = 'FoldingLatticeScreen';
  foldingScreen.position.set(-5.36, 0, -4.62);
  foldingScreen.rotation.y = Math.PI * 0.36;
  mainHallGroup.add(foldingScreen);

  // 1D. Tall Bogu Curio Bookcase with Blue Cool-Light LED Strips (高大博古书柜)
  const boguShelf = buildBoguBookcase(mats, rng);
  boguShelf.name = 'BoguCurioBookcase';
  boguShelf.position.set(-3.84, 0, -5.92);
  mainHallGroup.add(boguShelf);

  // 1E. Dark Wood Back Storage Cabinet (深木色储物柜)
  const storageCab = new THREE.Group();
  storageCab.name = 'BackStorageCabinet';
  storageCab.position.set(-1.56, 0, -5.94);

  const cabBody = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.92, 0.46), mats.darkWood);
  cabBody.position.y = 0.46;
  storageCab.add(cabBody);

  const cabTop = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.045, 0.50), mats.warmWood);
  cabTop.position.y = 0.94;
  storageCab.add(cabTop);

  // 3 cabinet door panels with brass ring pulls
  for (let i = -1; i <= 1; i++) {
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.72, 0.025), mats.warmWood);
    door.position.set(i * 0.51, 0.48, 0.232);
    storageCab.add(door);

    const pull = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.005, 6, 10), mats.brassMetal);
    pull.position.set(i * 0.51 + 0.14, 0.50, 0.252);
    markNoOutline(pull);
    storageCab.add(pull);
  }

  // Props atop the storage cabinet
  const cabJar1 = buildCeramicJar(0.095, 0.26, mats.celadon, mats);
  cabJar1.position.set(-0.52, 0.962, 0.02);
  const cabJar2 = buildCeramicJar(0.082, 0.22, mats.cobaltGlaze, mats);
  cabJar2.position.set(-0.26, 0.962, -0.02);
  const cabTray = buildWoodenTray(0.42, 0.26, mats);
  cabTray.position.set(0.28, 0.962, 0.02);
  const cabPot = buildTeapot(1.0, mats.ochreGlaze, mats);
  cabPot.position.set(0.22, 0.978, 0.01);
  const cabCup = buildTeaCup(mats, mats.blueWhitePorcelain);
  cabCup.position.set(0.38, 0.978, 0.04);
  storageCab.add(cabJar1, cabJar2, cabTray, cabPot, cabCup);
  mainHallGroup.add(storageCab);

  // 1F. Back Wall Wide Glowing Tea Menu Screen (宽屏发光茶单屏) & Cool-Light Lightbox (冷光灯箱)
  const wallMenuGroup = new THREE.Group();
  wallMenuGroup.name = 'WallGlowingTeaMenuScreen';
  wallMenuGroup.position.set(-1.56, 1.72, -6.22);

  const menuCasing = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.86, 0.06), mats.darkIron);
  wallMenuGroup.add(menuCasing);

  const menuScreenMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.holoTeaMenu || null,
    emissive: 0x62e8ff,
    emissiveMap: textures.holoTeaMenu || null,
    emissiveIntensity: 1.28,
    roughness: 0.25,
    metalness: 0.05,
  });
  const menuFace = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 0.76), menuScreenMat);
  menuFace.position.z = 0.034;
  markNoOutline(menuFace);
  wallMenuGroup.add(menuFace);

  // Thin cyan frame accent bars
  const menuTrimTop = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.018, 0.07), mats.cyanStrip);
  menuTrimTop.position.y = 0.43;
  const menuTrimBot = menuTrimTop.clone();
  menuTrimBot.position.y = -0.43;
  markNoOutline(menuTrimTop);
  markNoOutline(menuTrimBot);
  wallMenuGroup.add(menuTrimTop, menuTrimBot);
  mainHallGroup.add(wallMenuGroup);

  flickerPanels.push({
    material: menuScreenMat,
    baseIntensity: 1.28,
    phase: 0.4,
  });

  // Back wall cool-light lightbox (west of Bogu bookcase)
  const lightboxGroup = new THREE.Group();
  lightboxGroup.name = 'WallCoolLightbox';
  lightboxGroup.position.set(-5.54, 1.72, -6.22);

  const lbBox = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.62, 0.075), mats.darkIron);
  lightboxGroup.add(lbBox);

  const lbMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: localTex.coolLightbox || null,
    emissive: 0x58e2ff,
    emissiveMap: localTex.coolLightbox || null,
    emissiveIntensity: 1.32,
    roughness: 0.22,
  });
  const lbFace = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.54), lbMat);
  lbFace.position.z = 0.041;
  markNoOutline(lbFace);
  lightboxGroup.add(lbFace);
  mainHallGroup.add(lightboxGroup);

  flickerPanels.push({
    material: lbMat,
    baseIntensity: 1.32,
    phase: 2.7,
  });

  // 1G. Warm Wooden Lattice Partition (暖色木格隔断)
  const partition = new THREE.Group();
  partition.name = 'WarmLatticePartition';
  partition.position.set(-0.48, 0, -4.92);

  const partL = 1.46;
  const partH = 2.34;
  const postN = new THREE.Mesh(new THREE.BoxGeometry(0.07, partH, 0.07), mats.darkWood);
  postN.position.set(0, partH / 2, -partL / 2);
  const postS = postN.clone();
  postS.position.z = partL / 2;
  partition.add(postN, postS);

  const partTop = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.06, partL), mats.darkWood);
  partTop.position.y = partH - 0.03;
  const partMid = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.045, partL), mats.darkWood);
  partMid.position.y = 0.68;
  const partKick = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.64, partL - 0.08), mats.warmWood);
  partKick.position.y = 0.34;
  partition.add(partTop, partMid, partKick);

  // Open lattice bars
  for (let i = -3; i <= 3; i++) {
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.024, partH - 0.74, 0.022), mats.lightWood);
    vBar.position.set(0, 0.70 + (partH - 0.74) / 2, i * 0.18);
    markNoOutline(vBar);
    partition.add(vBar);
  }
  for (let j = 1; j <= 5; j++) {
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.022, partL - 0.08), mats.lightWood);
    hBar.position.set(0, 0.68 + j * 0.27, 0);
    markNoOutline(hBar);
    partition.add(hBar);
  }
  mainHallGroup.add(partition);

  // 1H. Half-Ajar Wooden Backroom Door (后场半掩木门)
  const backDoor = new THREE.Group();
  backDoor.name = 'BackroomHalfAjarDoor';
  backDoor.position.set(0.36, 0, -6.22);

  const doorW = 0.96;
  const doorH = 2.12;
  // Door jambs + lintel
  const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.08, doorH, 0.10), mats.darkWood);
  jambL.position.set(-doorW / 2, doorH / 2, 0);
  const jambR = jambL.clone();
  jambR.position.x = doorW / 2;
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.12, 0.09, 0.11), mats.darkWood);
  lintel.position.set(0, doorH + 0.045, 0);
  backDoor.add(jambL, jambR, lintel);

  // Subtle warm amber backroom glow recess behind the ajar door
  const recess = new THREE.Mesh(new THREE.PlaneGeometry(doorW - 0.08, doorH - 0.04), mats.warmGlowBackdrop);
  recess.position.set(0, doorH / 2, -0.042);
  markNoOutline(recess);
  backDoor.add(recess);

  // Left fixed narrow leaf & right half-ajar swung leaf (swings inward toward +Z)
  const leafPivot = new THREE.Group();
  leafPivot.position.set(-doorW / 2 + 0.04, 0, 0.02);
  leafPivot.rotation.y = -0.44; // Half-ajar inward (+Z)
  const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.08, doorH - 0.04, 0.042), mats.warmWood);
  doorLeaf.position.set((doorW - 0.08) / 2, (doorH - 0.04) / 2, 0);
  leafPivot.add(doorLeaf);

  // Upper frosted warm glass pane on door leaf
  const doorPane = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.26, 0.72, 0.052), mats.paperWarm);
  doorPane.position.set((doorW - 0.08) / 2, 1.48, 0);
  markNoOutline(doorPane);
  leafPivot.add(doorPane);

  const doorKnob = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), mats.brassMetal);
  doorKnob.position.set(doorW - 0.22, 1.02, 0.04);
  markNoOutline(doorKnob);
  leafPivot.add(doorKnob);

  backDoor.add(leafPivot);
  mainHallGroup.add(backDoor);

  // 1I. Cyber-Fusion Tea Bar Counter (茶吧台: 全息菜单 + 触控屏 + 赛博音响 + 数字茶牌)
  const teaBar = new THREE.Group();
  teaBar.name = 'CyberTeaBarCounter';
  teaBar.position.set(0.48, 0, -3.45);

  const barW = 0.72;
  const barL = 2.02;
  const barH = 0.86;

  const barBody = new THREE.Mesh(new THREE.BoxGeometry(barW - 0.06, barH - 0.05, barL - 0.06), mats.warmWood);
  barBody.position.y = (barH - 0.05) / 2;
  teaBar.add(barBody);

  const barTop = new THREE.Mesh(new THREE.BoxGeometry(barW, 0.052, barL), mats.darkWood);
  barTop.position.y = barH - 0.026;
  teaBar.add(barTop);

  // Vertical wood slats on front face (-X)
  for (let i = -5; i <= 5; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.022, barH - 0.14, 0.052), mats.darkWood);
    slat.position.set(-barW / 2 + 0.02, (barH - 0.06) / 2, i * 0.165);
    markNoOutline(slat);
    teaBar.add(slat);
  }

  // Under-counter cool cyan LED strip
  const barLed = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.016, barL - 0.10), mats.cyanStrip);
  barLed.position.set(-barW / 2 + 0.01, barH - 0.062, 0);
  markNoOutline(barLed);
  teaBar.add(barLed);

  // Embedded transparent touch interface (透明触控界面)
  const touchFrame = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.018, 0.42), mats.darkIron);
  touchFrame.position.set(-0.08, barH + 0.022, 0.42);
  touchFrame.rotation.z = 0.24;
  teaBar.add(touchFrame);

  const touchMat = new THREE.MeshBasicMaterial({
    map: localTex.touchPanel || null,
    color: 0xffffff,
    transparent: true,
    opacity: 0.92,
  });
  const touchFace = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.24), touchMat);
  touchFace.position.set(-0.088, barH + 0.036, 0.42);
  touchFace.rotation.order = 'YXZ';
  touchFace.rotation.y = -Math.PI / 2;
  touchFace.rotation.x = -Math.PI / 2 + 0.24;
  markNoOutline(touchFace);
  teaBar.add(touchFace);

  // Main floating translucent holographic tea menu (小型透明全息菜单)
  const holoPad = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.10, 0.026, 14), mats.darkIron);
  holoPad.position.set(-0.02, barH + 0.013, -0.14);
  teaBar.add(holoPad);

  const holoPadGlow = new THREE.Mesh(new THREE.RingGeometry(0.042, 0.068, 16), mats.cyanStrip);
  holoPadGlow.rotation.x = -Math.PI / 2;
  holoPadGlow.position.set(-0.02, barH + 0.028, -0.14);
  markNoOutline(holoPadGlow);
  teaBar.add(holoPadGlow);

  const barHoloMat = createHologramMaterial({
    map: textures.holoTeaMenu || null,
    color: PALETTE.neonCyan,
    accentColor: PALETTE.neonMagenta,
    opacity: 0.86,
  });
  const barHoloMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.56), barHoloMat);
  const barHoloBaseY = barH + 0.28;
  barHoloMesh.position.set(-0.02, barHoloBaseY, -0.14);
  barHoloMesh.rotation.y = -Math.PI * 0.28;
  markNoOutline(barHoloMesh);
  teaBar.add(barHoloMesh);

  holograms.push({
    mesh: barHoloMesh,
    material: barHoloMat,
    baseY: barHoloBaseY,
    amp: 0.035,
    speed: 1.55,
    rotSpeed: 0.22,
    baseRotY: -Math.PI * 0.28,
    oscillateRot: true,
    phase: 0.0,
  });

  // Cyber-style compact speaker with animated LED spectrum bars (赛博风小型音响)
  const speaker = buildCyberSpeaker(mats, spectrumBars);
  speaker.position.set(0.08, barH, -0.72);
  teaBar.add(speaker);

  // Small glowing digital tea plaque (数字茶牌)
  const digitalPlaque = new THREE.Group();
  digitalPlaque.position.set(-0.12, barH, 0.80);
  const dpStand = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.02, 0.18), mats.darkIron);
  dpStand.position.y = 0.01;
  const dpBody = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.16, 0.16), mats.darkIron);
  dpBody.position.set(0, 0.09, 0);
  dpBody.rotation.z = 0.18;
  const dpGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.12), mats.cyanStrip);
  dpGlow.position.set(-0.016, 0.09, 0);
  dpGlow.rotation.y = -Math.PI / 2;
  markNoOutline(dpGlow);
  digitalPlaque.add(dpStand, dpBody, dpGlow);
  teaBar.add(digitalPlaque);

  // Bar teaware accents
  const barJar = buildCeramicJar(0.072, 0.18, mats.celadon, mats);
  barJar.position.set(0.16, barH, 0.16);
  const barCups = buildPorcelainBowlStack(3, mats);
  barCups.position.set(0.16, barH, 0.66);
  teaBar.add(barJar, barCups);

  mainHallGroup.add(teaBar);

  // 1J. Oil-paper Umbrella Stand, Indoor Potted Plants & Warm Cream Short Lintel Curtains
  const umbrellaStand = buildUmbrellaStand(mats);
  umbrellaStand.name = 'OilPaperUmbrellaStand';
  umbrellaStand.position.set(-5.62, 0, -2.26);
  mainHallGroup.add(umbrellaStand);

  const plantWest = buildIndoorPlant(mats, 1.05);
  plantWest.name = 'IndoorPlantWest';
  plantWest.position.set(-5.58, 0, -3.68);
  mainHallGroup.add(plantWest);

  const plantEast = buildIndoorPlant(mats, 0.86);
  plantEast.name = 'IndoorPlantEast';
  plantEast.position.set(0.96, 0, -2.18);
  mainHallGroup.add(plantEast);

  // Warm cream-beige short lintel cloth curtains (门楣垂挂暖米色短布帘)
  const norenGroup = new THREE.Group();
  norenGroup.name = 'WarmLintelShortCurtain';
  norenGroup.position.set(-2.40, 2.28, -1.98); // World Y = 0.36 + 2.28 = 2.64

  const norenRod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 2.24, 8), mats.darkWood);
  norenRod.rotation.z = Math.PI / 2;
  markNoOutline(norenRod);
  norenGroup.add(norenRod);

  const panelCount = 4;
  for (let i = 0; i < panelCount; i++) {
    const px = -0.81 + i * 0.54;
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.44, 0.016), mats.creamFabric);
    cloth.position.set(px, -0.23, 0);
    markNoOutline(cloth);
    norenGroup.add(cloth);

    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.032, 0.020), mats.warmWood);
    trim.position.set(px, -0.43, 0);
    markNoOutline(trim);
    norenGroup.add(trim);
  }
  mainHallGroup.add(norenGroup);

  // 1K. Ceiling Warm Paper Lanterns (3) & Hexagonal Palace Lantern (1)
  const mainCeilingLocalY = 2.58; // World Y = 0.36 + 2.58 = 2.94 (safely below main eave 3.18)
  const mainLanternCoords = [
    [-4.42, -3.08, 0.56, 0.2],
    [-2.42, -2.42, 0.50, 1.4],
    [0.42, -3.38, 0.54, 2.6],
  ];
  for (const [lx, lz, drop, ph] of mainLanternCoords) {
    const lantern = buildPaperLantern(drop, mats, lanterns, ph);
    lantern.position.set(lx, mainCeilingLocalY, lz);
    mainHallGroup.add(lantern);
  }

  const palaceLantern = buildHexPalaceLantern(0.54, mats, lanterns);
  palaceLantern.name = 'HexagonalPalaceLantern';
  palaceLantern.position.set(-2.35, mainCeilingLocalY, -4.38);
  mainHallGroup.add(palaceLantern);

  // =========================================================================
  // 2. EAST WING STREET-FACING TEA SHOP (东厢临街茶铺) — x ∈ [1.5, 4.5], z ∈ [-5.4, 2.7]
  // =========================================================================
  const eastWingGroup = new THREE.Group();
  eastWingGroup.name = 'EastWingTeaShop';
  eastWingGroup.position.y = FLOOR_Y;
  group.add(eastWingGroup);

  // 2A. South Street-Facing Counter & Stepped Riser (临街主柜台 + 多宝阶梯架 + 全息茶盏)
  const streetCounter = new THREE.Group();
  streetCounter.name = 'StreetFacingShopCounter';
  streetCounter.position.set(3.00, 0, 2.00); // spans x ∈ [1.86, 4.14], z ∈ [1.61, 2.39]

  const scW = 2.28;
  const scD = 0.78;
  const scH = 0.82;

  const scBody = new THREE.Mesh(new THREE.BoxGeometry(scW - 0.06, scH - 0.05, scD - 0.06), mats.warmWood);
  scBody.position.y = (scH - 0.05) / 2;
  streetCounter.add(scBody);

  const scTop = new THREE.Mesh(new THREE.BoxGeometry(scW, 0.052, scD), mats.darkWood);
  scTop.position.y = scH - 0.026;
  streetCounter.add(scTop);

  // Front decorative frame panels facing south street (+Z)
  for (let i = -1; i <= 1; i++) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.56, 0.024), mats.darkWood);
    panel.position.set(i * 0.70, 0.40, scD / 2 - 0.022);
    streetCounter.add(panel);
  }

  // Cool cyan LED strip under front street counter lip
  const scLed = new THREE.Mesh(new THREE.BoxGeometry(scW - 0.14, 0.016, 0.016), mats.cyanStrip);
  scLed.position.set(0, scH - 0.062, scD / 2 - 0.01);
  markNoOutline(scLed);
  streetCounter.add(scLed);

  // Stepped wooden multi-tier display riser on counter top (阶梯陈列架)
  const step1 = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.11, 0.52), mats.warmWood);
  step1.position.set(-0.34, scH + 0.055, -0.06);
  const step2 = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.11, 0.28), mats.lightWood);
  step2.position.set(-0.34, scH + 0.165, -0.18);
  streetCounter.add(step1, step2);

  // Dense traditional goods on the stepped street counter
  const step2Jars = [
    [-0.86, 0.075, 0.21, mats.celadon],
    [-0.60, 0.088, 0.25, mats.cobaltGlaze],
    [-0.32, 0.072, 0.19, mats.ochreGlaze],
    [-0.04, 0.085, 0.24, mats.terracottaClay],
    [0.20, 0.068, 0.18, mats.plumGlaze],
  ];
  for (const [jx, jr, jh, jMat] of step2Jars) {
    const jar = buildCeramicJar(jr, jh, jMat, mats, { withLabel: true });
    jar.position.set(jx, scH + 0.22, -0.18);
    streetCounter.add(jar);
  }

  // Front step1: woven bamboo dried-goods baskets + colorful tea bricks + wooden tags
  const bsk1 = buildBambooGoodsBasket(0.125, 0.10, 0x4b8f52, mats, rng);
  bsk1.position.set(-0.82, scH + 0.11, 0.08);
  const bsk2 = buildBambooGoodsBasket(0.125, 0.10, 0xdca83c, mats, rng);
  bsk2.position.set(-0.50, scH + 0.11, 0.08);
  const bsk3 = buildBambooGoodsBasket(0.12, 0.095, 0xc2483b, mats, rng);
  bsk3.position.set(-0.18, scH + 0.11, 0.08);
  streetCounter.add(bsk1, bsk2, bsk3);

  const counterBricks = buildTeaBrickStack(mats, 0x2f6d63);
  counterBricks.position.set(0.16, scH + 0.11, 0.08);
  streetCounter.add(counterBricks);

  // Front counter lip: stacked blue-and-white porcelain bowls + wooden tray + tags
  const bowlStackA = buildPorcelainBowlStack(4, mats);
  bowlStackA.position.set(-0.78, scH, 0.28);
  const bowlStackB = buildPorcelainBowlStack(3, mats);
  bowlStackB.position.set(-0.58, scH, 0.29);
  const counterTray = buildWoodenTray(0.34, 0.22, mats);
  counterTray.position.set(-0.18, scH, 0.26);
  const counterTeapot = buildTeapot(0.9, mats.porcelainWhite, mats);
  counterTeapot.position.set(-0.24, scH + 0.016, 0.26);
  const counterCup = buildTeaCup(mats, mats.blueWhitePorcelain);
  counterCup.position.set(-0.08, scH + 0.016, 0.28);

  const tag1 = buildWoodenPriceTag(mats);
  tag1.position.set(-0.34, scH + 0.11, 0.20);
  const tag2 = buildWoodenPriceTag(mats);
  tag2.position.set(0.32, scH, 0.28);
  streetCounter.add(bowlStackA, bowlStackB, counterTray, counterTeapot, counterCup, tag1, tag2);

  // Counter corner: tiny floating holographic teacup projection (微小的悬浮全息茶盏投影)
  const holoCup = buildHoloTeacupProjection(mats, holograms);
  holoCup.name = 'FloatingHoloTeacup';
  holoCup.position.set(0.76, scH, 0.02);
  streetCounter.add(holoCup);

  eastWingGroup.add(streetCounter);

  // Floor baskets tucked right beside the counter (still strictly inside bounds)
  const floorBasket1 = buildBambooGoodsBasket(0.17, 0.22, 0x568d54, mats, rng);
  floorBasket1.position.set(1.94, 0, 1.32);
  const floorBasket2 = buildBambooGoodsBasket(0.15, 0.19, 0xd49b3e, mats, rng);
  floorBasket2.position.set(4.12, 0, 1.28);
  eastWingGroup.add(floorBasket1, floorBasket2);

  // 2B. West Courtyard-Facing Double-Sided Open Stepped Rack (临院双面通透多宝陈列架)
  const westRack = buildOpenDisplayRack(2.80, 0.54, 1.72, mats, rng, { includeCyanStrip: true });
  westRack.name = 'CourtyardFacingDisplayRack';
  westRack.position.set(1.92, 0, -0.35); // spans x ∈ [1.65, 2.19], z ∈ [-1.75, 1.05]
  eastWingGroup.add(westRack);

  // 2C. East Alley-Facing Open Stepped Rack (临巷双面通透陈列架)
  const eastRack = buildOpenDisplayRack(3.04, 0.58, 1.68, mats, rng, { includeCyanStrip: true });
  eastRack.name = 'AlleyFacingDisplayRack';
  eastRack.position.set(4.06, 0, -0.62); // spans x ∈ [3.77, 4.35], z ∈ [-2.14, 0.90]
  eastRack.rotation.y = Math.PI; // Cyan strip faces east alley windows
  eastWingGroup.add(eastRack);

  // 2D. North Rear Apothecary Tea Cabinet (东厢北侧高货架)
  const northShopRack = buildOpenDisplayRack(2.44, 0.50, 2.08, mats, rng, { includeCyanStrip: true });
  northShopRack.name = 'EastWingRearCabinet';
  northShopRack.position.set(3.00, 0, -4.96); // rotated 90° -> spans x ∈ [1.78, 4.22], z ∈ [-5.21, -4.71]
  northShopRack.rotation.y = -Math.PI / 2;
  eastWingGroup.add(northShopRack);

  // 2E. Mid-Rear Tea Preparation Table (东厢后段分装茶台)
  const prepTable = new THREE.Group();
  prepTable.name = 'ShopPrepTable';
  prepTable.position.set(3.04, 0, -3.38);

  const ptW = 1.32;
  const ptD = 0.72;
  const ptH = 0.76;
  const ptTop = new THREE.Mesh(new THREE.BoxGeometry(ptW, 0.046, ptD), mats.warmWood);
  ptTop.position.y = ptH - 0.023;
  prepTable.add(ptTop);

  const ptShelf = new THREE.Mesh(new THREE.BoxGeometry(ptW - 0.10, 0.03, ptD - 0.10), mats.darkWood);
  ptShelf.position.y = 0.22;
  prepTable.add(ptShelf);

  for (const lx of [-ptW / 2 + 0.055, ptW / 2 - 0.055]) {
    for (const lz of [-ptD / 2 + 0.055, ptD / 2 - 0.055]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.055, ptH - 0.04, 0.055), mats.darkWood);
      leg.position.set(lx, (ptH - 0.04) / 2, lz);
      prepTable.add(leg);
    }
  }

  // Props on prep table
  const prepTray = buildWoodenTray(0.46, 0.32, mats);
  prepTray.position.set(-0.26, ptH, 0);
  const prepJar1 = buildCeramicJar(0.088, 0.24, mats.celadon, mats);
  prepJar1.position.set(0.32, ptH, -0.10);
  const prepJar2 = buildCeramicJar(0.078, 0.20, mats.ochreGlaze, mats);
  prepJar2.position.set(0.48, ptH, 0.12);
  const prepBowls = buildPorcelainBowlStack(4, mats);
  prepBowls.position.set(-0.28, ptH + 0.016, -0.02);
  const prepBricks = buildTeaBrickStack(mats, 0xb84336);
  prepBricks.position.set(0.06, ptH, 0.10);
  const underBasket = buildBambooGoodsBasket(0.16, 0.18, 0x4e8c56, mats, rng);
  underBasket.position.set(-0.26, 0.235, 0);
  const underJar = buildCeramicJar(0.12, 0.28, mats.terracottaClay, mats);
  underJar.position.set(0.26, 0.235, 0);
  prepTable.add(prepTray, prepJar1, prepJar2, prepBowls, prepBricks, underBasket, underJar);
  eastWingGroup.add(prepTable);

  // 2F. Hanging Glowing Neon Price Board above South Counter (发光霓虹价格牌)
  const eastCeilingLocalY = 2.40; // World Y = 0.36 + 2.40 = 2.76 (safely below eastWing eave 2.96)
  const priceBoardGroup = new THREE.Group();
  priceBoardGroup.name = 'NeonPriceBoard';
  priceBoardGroup.position.set(2.98, 1.50, 1.98); // World Y = 1.86 (unobstructed below south fascia)

  // Two metal suspension rods to ceiling (local y = 2.40)
  for (const rx of [-0.56, 0.56]) {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.56, 6), mats.darkIron);
    rod.position.set(rx, 0.62, 0);
    markNoOutline(rod);
    priceBoardGroup.add(rod);
  }

  const pbFrame = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.72, 0.065), mats.darkIron);
  priceBoardGroup.add(pbFrame);

  const pbMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.neonPriceBoard || null,
    emissive: 0x62e8ff,
    emissiveMap: textures.neonPriceBoard || null,
    emissiveIntensity: 1.36,
    roughness: 0.2,
  });
  const pbFront = new THREE.Mesh(new THREE.PlaneGeometry(1.40, 0.64), pbMat);
  pbFront.position.z = 0.036;
  markNoOutline(pbFront);
  const pbBack = new THREE.Mesh(new THREE.PlaneGeometry(1.40, 0.64), pbMat);
  pbBack.position.z = -0.036;
  pbBack.rotation.y = Math.PI;
  markNoOutline(pbBack);
  priceBoardGroup.add(pbFront, pbBack);

  // Glowing magenta top/bottom neon tube borders
  const pbTubeTop = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.02, 0.075), mats.cyanStrip);
  pbTubeTop.position.y = 0.36;
  const pbTubeBot = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.02, 0.075), mats.magentaStrip);
  pbTubeBot.position.y = -0.36;
  markNoOutline(pbTubeTop);
  markNoOutline(pbTubeBot);
  priceBoardGroup.add(pbTubeTop, pbTubeBot);

  eastWingGroup.add(priceBoardGroup);

  flickerPanels.push({
    material: pbMat,
    baseIntensity: 1.36,
    phase: 4.3,
  });

  // 2G. Small Glowing Wall/Post Cyber Symbols (墙面小发光符号)
  const runeMat = new THREE.MeshBasicMaterial({
    map: textures.circuitRunes || null,
    color: PALETTE.neonCyan,
    transparent: true,
    opacity: 0.88,
    side: THREE.DoubleSide,
  });
  runeMat.color.multiplyScalar(1.25);

  const runeSpots = [
    { pos: [1.62, 1.88, -2.55], rotY: -Math.PI / 2, w: 0.38, h: 0.38 },
    { pos: [4.38, 1.86, -2.68], rotY: Math.PI / 2, w: 0.40, h: 0.40 },
    { pos: [3.00, 2.22, -5.22], rotY: 0, w: 0.56, h: 0.32 },
  ];
  for (const rs of runeSpots) {
    const rune = new THREE.Mesh(new THREE.PlaneGeometry(rs.w, rs.h), runeMat);
    rune.position.set(rs.pos[0], rs.pos[1], rs.pos[2]);
    rune.rotation.y = rs.rotY;
    markNoOutline(rune);
    eastWingGroup.add(rune);
  }

  // 2H. Swaying "茶 / 茗" Cloth Banners (檐下/门侧随风轻摆的布幡)
  const bannerSW = buildTeaClothBanner(
    0.34,
    0.78,
    textures.teaBanner || null,
    mats,
    clothBanners,
    0.0
  );
  bannerSW.name = 'TeaClothBannerSW';
  bannerSW.position.set(1.74, 2.16, 2.44); // World Y = 2.52
  bannerSW.rotation.y = 0.28;
  eastWingGroup.add(bannerSW);

  const bannerSE = buildTeaClothBanner(
    0.34,
    0.74,
    textures.teaBanner || null,
    mats,
    clothBanners,
    1.7
  );
  bannerSE.name = 'TeaClothBannerSE';
  bannerSE.position.set(4.24, 2.12, 2.38); // World Y = 2.48
  bannerSE.rotation.y = -0.32;
  eastWingGroup.add(bannerSE);

  // 2I. East Wing Suspended Warm Paper Lanterns (2)
  const eastLantern1 = buildPaperLantern(0.46, mats, lanterns, 3.8);
  eastLantern1.position.set(2.98, eastCeilingLocalY, -0.45);
  const eastLantern2 = buildPaperLantern(0.48, mats, lanterns, 5.1);
  eastLantern2.position.set(2.98, eastCeilingLocalY, -3.35);
  eastWingGroup.add(eastLantern1, eastLantern2);

  // =========================================================================
  // 3. SHADOWS & MODERATE ANIME EDGE OUTLINES (threshold 34~36°, avoids black clutter)
  // =========================================================================
  setShadow(group, true, true);

  // Apply crisp anime ink outlines to hard-surface furniture, racks, and hero vessels;
  // micro props, LED strips, holograms, steam, and cushions marked noOutline remain clean.
  addEdgeOutline(mainHallGroup, { threshold: 35, color: PALETTE.outlineInk, opacity: 0.68 });
  addEdgeOutline(eastWingGroup, { threshold: 36, color: PALETTE.outlineInk, opacity: 0.66 });

  // =========================================================================
  // 4. UPDATE LOOP (elapsed, delta)
  // =========================================================================
  function update(elapsed, _delta) {
    const t = Number.isFinite(elapsed) ? elapsed : 0;

    // 4.1 Warm indoor lanterns: gentle pendulum sway + warm breathing glow
    for (let i = 0; i < lanterns.length; i++) {
      const l = lanterns[i];
      l.pivot.rotation.z = Math.sin(t * 1.15 + l.phase) * l.swayAmp;
      l.pivot.rotation.x = Math.cos(t * 0.85 + l.phase * 1.3) * (l.swayAmp * 0.65);

      const breath = 0.94 + 0.08 * Math.sin(t * 2.4 + l.phase) + 0.03 * Math.sin(t * 6.7 + l.phase);
      l.glowMat.emissiveIntensity = l.baseIntensity * breath;
    }

    // 4.2 Cool-light lightbox, glowing tea menu screen & neon price board:
    // steady glow with occasional brief voltage dip/flicker
    for (let i = 0; i < flickerPanels.length; i++) {
      const p = flickerPanels[i];
      const slowCycle = Math.sin(t * 0.72 + p.phase) * Math.sin(t * 1.93 + p.phase * 1.7);
      let dip = 1.0;
      if (slowCycle > 0.88) {
        const fastPulse = Math.sin(t * 42.0 + p.phase);
        dip = fastPulse > 0.2 ? 0.66 : 0.96;
      }
      p.material.emissiveIntensity = p.baseIntensity * dip;
    }

    // 4.3 Floating holographic menu & holographic teacup projection
    for (let i = 0; i < holograms.length; i++) {
      const h = holograms[i];
      if (h.material?.uniforms?.uTime) {
        h.material.uniforms.uTime.value = t;
      }
      h.mesh.position.y = h.baseY + Math.sin(t * h.speed + h.phase) * h.amp;
      if (h.oscillateRot) {
        h.mesh.rotation.y = h.baseRotY + Math.sin(t * 0.7 + h.phase) * 0.16;
      } else {
        h.mesh.rotation.y = h.baseRotY + t * h.rotSpeed;
      }
    }

    // 4.4 Cyber speaker LED spectrum bars gentle rhythmic dance
    for (let i = 0; i < spectrumBars.length; i++) {
      const b = spectrumBars[i];
      const wave =
        0.5 +
        0.32 * Math.sin(t * b.freq + b.phase) +
        0.18 * Math.cos(t * (b.freq * 1.7) - b.phase);
      const sy = b.minScale + Math.max(0, Math.min(1, wave)) * (b.maxScale - b.minScale);
      b.mesh.scale.y = sy;
    }

    // 4.5 Tea stove rising hot steam planes: smooth looping rise, drift & fade
    for (let i = 0; i < steamPlanes.length; i++) {
      const s = steamPlanes[i];
      const cycle = (t * s.speed + s.phase) % 1.0;
      s.mesh.position.y = s.originY + cycle * s.riseHeight;
      s.mesh.position.x = s.originX + Math.sin(t * 1.6 + s.phase * 6.28) * (0.02 + cycle * 0.045);
      s.mesh.position.z = s.originZ + Math.cos(t * 1.3 + s.phase * 6.28) * (0.015 + cycle * 0.03);

      const scaleXZ = 0.65 + cycle * 0.85;
      const scaleY = 0.72 + cycle * 0.55;
      s.mesh.scale.set(scaleXZ, scaleY, 1);

      // Smooth fade-in then fade-out envelope
      const fadeIn = Math.min(1.0, cycle / 0.22);
      const fadeOut = Math.max(0.0, (1.0 - cycle) / 0.55);
      s.material.opacity = Math.min(fadeIn, fadeOut) * 0.42;
    }

    // 4.6 Tea shop cloth banners gentle breeze sway
    for (let i = 0; i < clothBanners.length; i++) {
      const b = clothBanners[i];
      const gust = 0.65 + 0.35 * Math.sin(t * 0.65 + b.phase);
      b.upperPivot.rotation.x = (0.07 + Math.sin(t * 1.9 + b.phase) * 0.085) * gust;
      b.upperPivot.rotation.z = Math.cos(t * 1.35 + b.phase) * 0.035 * gust;
      b.lowerPivot.rotation.x = (0.05 + Math.sin(t * 2.6 + b.phase - 0.7) * 0.11) * gust;
    }
  }

  // Run one initial tick at t = 0 so animated scales/opacities start in a valid pose
  update(0, 0);

  // Compute diagnostics snapshot
  let meshCount = 0;
  group.traverse((child) => {
    if (child.isMesh && !child.userData.isOutline) meshCount += 1;
  });

  const diagnostics = {
    module: 'interiorTeaHouse',
    floorY: FLOOR_Y,
    meshCount,
    lanternCount: lanterns.length,
    hologramCount: holograms.length,
    flickerPanelCount: flickerPanels.length,
    spectrumBarCount: spectrumBars.length,
    steamPlaneCount: steamPlanes.length,
    clothBannerCount: clothBanners.length,
    boundsContract: {
      mainHall: { minX: -6.1, maxX: 1.3, minZ: -6.4, maxZ: -1.9 },
      eastWing: { minX: 1.5, maxX: 4.5, minZ: -5.4, maxZ: 2.7 },
    },
  };

  return { group, update, diagnostics };
}
