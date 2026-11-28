import * as THREE from 'three';

/**
 * Deterministic PRNG (Mulberry32) so all procedural Canvas2D textures
 * render identically across sessions with zero external assets.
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

function createCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  return { canvas, ctx };
}

function finalizeTexture(canvas, {
  repeat = false,
  repeatX = 1,
  repeatY = 1,
  srgb = true,
  anisotropy = 4,
} = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  if (repeat) {
    tex.repeat.set(repeatX, repeatY);
  }
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Build nearest-filtered RGBA DataTexture for Three.js MeshToonMaterial gradientMap.
 * Uses 4-byte RGBA pixels to avoid GL_UNPACK_ALIGNMENT issues on 3-px widths.
 */
export function createToonGradientTexture(steps = 3) {
  const bands =
    steps >= 4
      ? [58, 128, 198, 255]
      : [74, 168, 255];

  const data = new Uint8Array(bands.length * 4);
  for (let i = 0; i < bands.length; i++) {
    const v = bands[i];
    data[i * 4 + 0] = v;
    data[i * 4 + 1] = v;
    data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  }

  const tex = new THREE.DataTexture(
    data,
    bands.length,
    1,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  );
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function drawRoofTileTexture() {
  const w = 512;
  const h = 512;
  const { canvas, ctx } = createCanvas(w, h);
  const rng = createRng(10421);

  ctx.fillStyle = '#1D4D68';
  ctx.fillRect(0, 0, w, h);

  const cols = 16;
  const rows = 14;
  const colW = w / cols;
  const rowH = h / rows;

  // Vertical cylindrical tile ribs (筒瓦) & concave pans (板瓦) in bright peacock cyan-blue
  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    for (let c = 0; c < cols; c++) {
      const x = c * colW;
      const toneShift = (rng() - 0.5) * 14;

      // Concave pan base
      const panGrad = ctx.createLinearGradient(x, y, x + colW, y);
      panGrad.addColorStop(0.0, '#163D56');
      panGrad.addColorStop(0.28, '#286A89');
      panGrad.addColorStop(0.58, '#3B89AB');
      panGrad.addColorStop(0.84, '#296A88');
      panGrad.addColorStop(1.0, '#153850');
      ctx.fillStyle = panGrad;
      ctx.fillRect(x, y, colW, rowH);

      // Subtle vertical tile variation
      ctx.fillStyle =
        toneShift > 0
          ? `rgba(155, 224, 245, ${(toneShift / 85).toFixed(3)})`
          : `rgba(14, 34, 52, ${(-toneShift / 95).toFixed(3)})`;
      ctx.fillRect(x + 2, y + 2, colW - 4, rowH - 3);

      // Overlapping bottom arc shadow
      ctx.fillStyle = 'rgba(13, 33, 50, 0.64)';
      ctx.fillRect(x, y + rowH - 5, colW, 5);

      // Bright wet specular highlight near tile lip
      ctx.fillStyle = 'rgba(155, 224, 245, 0.34)';
      ctx.fillRect(x + colW * 0.34, y + 3, colW * 0.26, rowH - 9);

      // Raised cylindrical ridge on left boundary
      const ridgeW = colW * 0.36;
      const ridgeGrad = ctx.createLinearGradient(x, y, x + ridgeW, y);
      ridgeGrad.addColorStop(0.0, '#18425C');
      ridgeGrad.addColorStop(0.35, '#3F8FAF');
      ridgeGrad.addColorStop(0.62, '#9BE0F5');
      ridgeGrad.addColorStop(1.0, '#1E506C');
      ctx.fillStyle = ridgeGrad;
      ctx.fillRect(x, y, ridgeW, rowH);

      // Crisp anime ink seam
      ctx.strokeStyle = 'rgba(16, 36, 54, 0.72)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x, y + rowH - 1);
      ctx.lineTo(x + colW, y + rowH - 1);
      ctx.stroke();
    }
  }

  // Subtle wet rainwater streaks vertically
  for (let i = 0; i < 42; i++) {
    const sx = rng() * w;
    const sy = rng() * h;
    const len = 36 + rng() * 96;
    ctx.strokeStyle = `rgba(175, 234, 252, ${(0.09 + rng() * 0.11).toFixed(3)})`;
    ctx.lineWidth = 1 + rng() * 1.4;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx, Math.min(h, sy + len));
    ctx.stroke();
  }

  return finalizeTexture(canvas, { repeat: true, srgb: true, anisotropy: 8 });
}

function drawStonePavingTexture() {
  const w = 512;
  const h = 512;
  const { canvas, ctx } = createCanvas(w, h);
  const rng = createRng(20881);

  // Dark wet mortar base
  ctx.fillStyle = '#18202C';
  ctx.fillRect(0, 0, w, h);

  const rows = 8;
  const rowH = h / rows;

  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    const cols = r % 2 === 0 ? 4 : 5;
    const offset = r % 2 === 0 ? 0 : -w / (cols * 2);
    const colW = w / cols;

    for (let c = -1; c <= cols; c++) {
      const x = c * colW + offset;
      const pad = 3.5;

      const baseR = 52 + Math.floor((rng() - 0.5) * 18);
      const baseG = 66 + Math.floor((rng() - 0.5) * 20);
      const baseB = 84 + Math.floor((rng() - 0.5) * 22);

      const gx = ctx.createLinearGradient(x, y, x + colW, y + rowH);
      gx.addColorStop(0, `rgb(${baseR + 10}, ${baseG + 12}, ${baseB + 15})`);
      gx.addColorStop(0.6, `rgb(${baseR}, ${baseG}, ${baseB})`);
      gx.addColorStop(1, `rgb(${baseR - 10}, ${baseG - 10}, ${baseB - 8})`);
      ctx.fillStyle = gx;
      ctx.fillRect(x + pad, y + pad, colW - pad * 2, rowH - pad * 2);

      // Wet bevel top-left highlight
      ctx.strokeStyle = 'rgba(138, 174, 206, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x + pad, y + rowH - pad);
      ctx.lineTo(x + pad, y + pad);
      ctx.lineTo(x + colW - pad, y + pad);
      ctx.stroke();

      // Inner shadow bottom-right
      ctx.strokeStyle = 'rgba(16, 23, 38, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x + colW - pad, y + pad);
      ctx.lineTo(x + colW - pad, y + rowH - pad);
      ctx.lineTo(x + pad, y + rowH - pad);
      ctx.stroke();

      // Micro speckles & weathered marks
      for (let s = 0; s < 14; s++) {
        const sx = x + pad + rng() * (colW - pad * 2);
        const sy = y + pad + rng() * (rowH - pad * 2);
        const sr = 1 + rng() * 2.5;
        ctx.fillStyle =
          rng() > 0.5
            ? 'rgba(170, 200, 224, 0.08)'
            : 'rgba(14, 20, 30, 0.14)';
        ctx.fillRect(sx, sy, sr, sr);
      }
    }
  }

  return finalizeTexture(canvas, { repeat: true, srgb: true, anisotropy: 8 });
}

/**
 * Generates grayscale puddle masks:
 * - Puddle centers: 0.76 ~ 0.85 (rgb 194..217)
 * - Wet stone body: 0.18 (rgb 46)
 * - Stone joints: 0.03 (rgb 8)
 */
function drawWetMaskTexture(seed, puddles, gridCols, gridRows) {
  const w = 512;
  const h = 512;
  const { canvas, ctx } = createCanvas(w, h);
  const rng = createRng(seed);

  // Uniform wet stone baseline (~0.18 -> 46)
  ctx.fillStyle = 'rgb(46, 46, 46)';
  ctx.fillRect(0, 0, w, h);

  // Subtle slab-by-slab wetness variance
  const cw = w / gridCols;
  const rh = h / gridRows;
  for (let r = 0; r < gridRows; r++) {
    const offset = r % 2 === 0 ? 0 : -cw * 0.5;
    for (let c = -1; c <= gridCols; c++) {
      const v = Math.round(40 + rng() * 16);
      ctx.fillStyle = `rgb(${v}, ${v}, ${v})`;
      ctx.fillRect(c * cw + offset + 2, r * rh + 2, cw - 4, rh - 4);
    }
  }

  // Organic multi-lobe puddles (0.76~0.85 peak)
  for (const p of puddles) {
    const px = p.x * w;
    const py = p.y * h;
    const rx = p.rx * w;
    const ry = p.ry * h;
    const peak = Math.round((p.peak ?? 0.82) * 255);

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(p.rot ?? 0);
    ctx.scale(1, ry / rx);

    const grad = ctx.createRadialGradient(0, 0, rx * 0.12, 0, 0, rx);
    grad.addColorStop(0.0, `rgba(${peak}, ${peak}, ${peak}, 1.0)`);
    grad.addColorStop(0.52, `rgba(${Math.round(peak * 0.94)}, ${Math.round(peak * 0.94)}, ${Math.round(peak * 0.94)}, 0.92)`);
    grad.addColorStop(0.82, `rgba(${Math.round(peak * 0.55)}, ${Math.round(peak * 0.55)}, ${Math.round(peak * 0.55)}, 0.45)`);
    grad.addColorStop(1.0, 'rgba(46, 46, 46, 0.0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Darken brick/stone joints to ~0.03 (rgb 8) so puddles break naturally across grooves
  ctx.strokeStyle = 'rgba(8, 8, 8, 0.88)';
  ctx.lineWidth = 3;
  for (let r = 0; r <= gridRows; r++) {
    const y = r * rh;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();

    const offset = r % 2 === 0 ? 0 : cw * 0.5;
    for (let c = 0; c <= gridCols; c++) {
      const x = c * cw + offset;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + rh);
      ctx.stroke();
    }
  }

  return finalizeTexture(canvas, { repeat: false, srgb: false, anisotropy: 4 });
}

function drawPlasterWallTexture() {
  const w = 512;
  const h = 512;
  const { canvas, ctx } = createCanvas(w, h);
  const rng = createRng(30912);

  // Damp cool white plaster base (#AEBAC6)
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0.0, '#BAC6D2');
  bg.addColorStop(0.58, '#AEBAC6');
  bg.addColorStop(0.84, '#8A98A8');
  bg.addColorStop(1.0, '#627180');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Painterly plaster mottling
  for (let i = 0; i < 180; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const r = 14 + rng() * 44;
    const light = rng() > 0.45;
    ctx.fillStyle = light
      ? `rgba(218, 228, 236, ${(0.04 + rng() * 0.06).toFixed(3)})`
      : `rgba(88, 102, 118, ${(0.05 + rng() * 0.08).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rain streaks running down from top eaves
  for (let i = 0; i < 34; i++) {
    const sx = rng() * w;
    const len = 80 + rng() * 210;
    const grad = ctx.createLinearGradient(sx, 0, sx, len);
    grad.addColorStop(0, 'rgba(72, 86, 102, 0.24)');
    grad.addColorStop(1, 'rgba(72, 86, 102, 0.0)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 3 + rng() * 6;
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx + (rng() - 0.5) * 6, len);
    ctx.stroke();
  }

  // Bottom rising damp & moss transition
  for (let i = 0; i < 75; i++) {
    const mx = rng() * w;
    const my = h - rng() * 95;
    const mr = 10 + rng() * 34;
    const mossGrad = ctx.createRadialGradient(mx, my, 2, mx, my, mr);
    mossGrad.addColorStop(0, 'rgba(54, 84, 72, 0.46)');
    mossGrad.addColorStop(0.6, 'rgba(66, 94, 82, 0.20)');
    mossGrad.addColorStop(1, 'rgba(66, 94, 82, 0.0)');
    ctx.fillStyle = mossGrad;
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine hairline plaster cracks
  ctx.strokeStyle = 'rgba(42, 54, 68, 0.32)';
  ctx.lineWidth = 1.2;
  for (let c = 0; c < 6; c++) {
    let cx = rng() * w;
    let cy = 60 + rng() * (h - 140);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    for (let s = 0; s < 5; s++) {
      cx += (rng() - 0.5) * 28;
      cy += 10 + rng() * 20;
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  }

  const tex = finalizeTexture(canvas, { repeat: true, srgb: true, anisotropy: 4 });
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function drawGreyBrickTexture() {
  const w = 512;
  const h = 512;
  const { canvas, ctx } = createCanvas(w, h);
  const rng = createRng(40519);

  ctx.fillStyle = '#2A3340';
  ctx.fillRect(0, 0, w, h);

  const rows = 16;
  const cols = 8;
  const rowH = h / rows;
  const colW = w / cols;

  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    const shift = r % 2 === 0 ? 0 : colW * 0.5;
    for (let c = -1; c <= cols; c++) {
      const x = c * colW + shift;
      const shade = Math.floor((rng() - 0.5) * 24);
      const R = 74 + shade;
      const G = 88 + shade;
      const B = 104 + shade;
      ctx.fillStyle = `rgb(${R}, ${G}, ${B})`;
      ctx.fillRect(x + 2, y + 2, colW - 4, rowH - 4);

      ctx.fillStyle = 'rgba(170, 195, 218, 0.10)';
      ctx.fillRect(x + 2, y + 2, colW - 4, 3);
      ctx.fillStyle = 'rgba(16, 22, 34, 0.25)';
      ctx.fillRect(x + 2, y + rowH - 5, colW - 4, 3);
    }
  }

  return finalizeTexture(canvas, { repeat: true, srgb: true, anisotropy: 4 });
}

function drawWarmWoodTexture() {
  const w = 512;
  const h = 512;
  const { canvas, ctx } = createCanvas(w, h);
  const rng = createRng(51923);

  ctx.fillStyle = '#7A4222';
  ctx.fillRect(0, 0, w, h);

  const planks = 6;
  const plankW = w / planks;
  for (let p = 0; p < planks; p++) {
    const px = p * plankW;
    const delta = Math.floor((rng() - 0.5) * 22);
    ctx.fillStyle = `rgb(${122 + delta}, ${66 + Math.floor(delta * 0.65)}, ${34 + Math.floor(delta * 0.45)})`;
    ctx.fillRect(px, 0, plankW, h);

    // Wood grain streaks
    for (let g = 0; g < 28; g++) {
      const gx = px + rng() * plankW;
      ctx.strokeStyle =
        rng() > 0.45
          ? `rgba(54, 24, 10, ${(0.14 + rng() * 0.22).toFixed(3)})`
          : `rgba(182, 114, 62, ${(0.12 + rng() * 0.16).toFixed(3)})`;
      ctx.lineWidth = 1 + rng() * 2.2;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.bezierCurveTo(
        gx + (rng() - 0.5) * 8,
        h * 0.33,
        gx + (rng() - 0.5) * 8,
        h * 0.66,
        gx,
        h
      );
      ctx.stroke();
    }

    // Plank seam
    ctx.fillStyle = 'rgba(32, 14, 8, 0.72)';
    ctx.fillRect(px, 0, 2.5, h);
    ctx.fillStyle = 'rgba(205, 134, 78, 0.22)';
    ctx.fillRect(px + 2.5, 0, 1.5, h);
  }

  return finalizeTexture(canvas, { repeat: true, srgb: true, anisotropy: 4 });
}

function drawPlaqueTingYuTexture() {
  const w = 512;
  const h = 192;
  const { canvas, ctx } = createCanvas(w, h);

  // Dark lacquered timber background
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#1B161C');
  bg.addColorStop(0.5, '#120E14');
  bg.addColorStop(1, '#1E1618');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Outer carved gold frame
  ctx.strokeStyle = '#E6B24E';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  ctx.strokeStyle = '#FFE08A';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(22, 22, w - 44, h - 44);

  // Traditional corner cloud frets
  const corners = [
    [22, 22, 1, 1],
    [w - 22, 22, -1, 1],
    [22, h - 22, 1, -1],
    [w - 22, h - 22, -1, -1],
  ];
  ctx.strokeStyle = '#E6B24E';
  ctx.lineWidth = 3;
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 24);
    ctx.lineTo(cx + dx * 16, cy + dy * 24);
    ctx.lineTo(cx + dx * 16, cy + dy * 12);
    ctx.lineTo(cx + dx * 8, cy + dy * 12);
    ctx.lineTo(cx + dx * 8, cy + dy * 18);
    ctx.stroke();
  }

  // Warm golden calligraphy "听雨茶寮"
  ctx.save();
  ctx.font = 'bold 78px "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = '#FFA23A';
  ctx.shadowBlur = 18;
  ctx.fillStyle = '#FFD980';
  ctx.fillText('听 雨 茶 寮', w * 0.52, h * 0.53);
  ctx.shadowBlur = 4;
  ctx.fillStyle = '#FFF0BE';
  ctx.fillText('听 雨 茶 寮', w * 0.52, h * 0.53);
  ctx.restore();

  // Traditional vermilion seal stamp on left
  ctx.fillStyle = '#C83A28';
  ctx.fillRect(42, h * 0.5 - 20, 26, 40);
  ctx.strokeStyle = '#FFD980';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(45, h * 0.5 - 17, 20, 34);

  return finalizeTexture(canvas, { repeat: false, srgb: true, anisotropy: 4 });
}

function drawHoloAlleySignTexture() {
  const w = 256;
  const h = 512;
  const { canvas, ctx } = createCanvas(w, h);

  // Translucent neon indigo-violet backing
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0.0, 'rgba(26, 20, 68, 0.88)');
  bg.addColorStop(0.45, 'rgba(66, 32, 122, 0.82)');
  bg.addColorStop(1.0, 'rgba(18, 56, 92, 0.88)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle horizontal tech grid
  ctx.strokeStyle = 'rgba(56, 232, 255, 0.14)';
  ctx.lineWidth = 1;
  for (let y = 16; y < h; y += 16) {
    ctx.beginPath();
    ctx.moveTo(14, y);
    ctx.lineTo(w - 14, y);
    ctx.stroke();
  }

  // Glowing outer frame
  ctx.save();
  ctx.shadowColor = '#38E8FF';
  ctx.shadowBlur = 14;
  ctx.strokeStyle = '#38E8FF';
  ctx.lineWidth = 5;
  ctx.strokeRect(12, 12, w - 24, h - 24);
  ctx.restore();

  // Inner magenta cyber accent frame
  ctx.strokeStyle = '#C44DFF';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(24, 24, w - 48, h - 48);

  // Top cyber telemetry header
  ctx.fillStyle = '#38E8FF';
  ctx.font = 'bold 16px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('SECTOR // 09-R', w / 2, 52);

  // Divider bar
  ctx.fillStyle = '#C44DFF';
  ctx.fillRect(46, 62, w - 92, 3);

  // Vertical glowing calligraphy "听雨巷"
  const chars = ['听', '雨', '巷'];
  ctx.font = 'bold 94px "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  chars.forEach((ch, idx) => {
    const cy = 142 + idx * 110;
    ctx.save();
    ctx.shadowColor = idx === 1 ? '#38E8FF' : '#C44DFF';
    ctx.shadowBlur = 22;
    ctx.fillStyle = '#E8FCFF';
    ctx.fillText(ch, w / 2, cy);
    ctx.lineWidth = 2;
    ctx.strokeStyle = idx === 1 ? '#38E8FF' : '#DF96FF';
    ctx.strokeText(ch, w / 2, cy);
    ctx.restore();
  });

  // Bottom cyber footer & decorative bars
  ctx.fillStyle = 'rgba(56, 232, 255, 0.85)';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('TINGYU ALLEY 2088', w / 2, h - 54);
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#38E8FF' : '#C44DFF';
    ctx.fillRect(46 + i * 21, h - 38, 14, 6);
  }

  return finalizeTexture(canvas, { repeat: false, srgb: true, anisotropy: 4 });
}

function drawHoloTeaMenuTexture() {
  const w = 512;
  const h = 512;
  const { canvas, ctx } = createCanvas(w, h);

  // Clear transparent cyber panel
  ctx.fillStyle = 'rgba(12, 28, 48, 0.72)';
  ctx.fillRect(0, 0, w, h);

  // Subtle circuit grid
  ctx.strokeStyle = 'rgba(56, 232, 255, 0.12)';
  ctx.lineWidth = 1;
  for (let i = 0; i < w; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(w, i);
    ctx.stroke();
  }

  // Corner brackets & border
  ctx.strokeStyle = '#38E8FF';
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, w - 28, h - 28);

  // Header bar
  ctx.fillStyle = 'rgba(56, 232, 255, 0.22)';
  ctx.fillRect(24, 24, w - 48, 56);
  ctx.fillStyle = '#B8F7FF';
  ctx.font = 'bold 30px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('听雨茶寮  全息茶单', 40, 54);
  ctx.fillStyle = '#FFA23A';
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('LIVE // 88°C', w - 38, 54);

  // Tea items list
  const items = [
    ['明前龙井', 'LONGJING GREEN', '¥48', 0.9],
    ['安溪铁观音', 'TIEGUANYIN OOLONG', '¥52', 0.78],
    ['桂花乌龙', 'OSMANTHUS OOLONG', '¥42', 0.84],
    ['冷萃碧螺春', 'COLD BREW BILUO', '¥38', 0.94],
    ['雨夜陈普', 'AGED PU-ERH', '¥56', 0.72],
  ];

  items.forEach(([cn, en, price, level], i) => {
    const y = 116 + i * 56;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(56, 232, 255, 0.08)' : 'rgba(196, 77, 255, 0.08)';
    ctx.fillRect(28, y - 20, 310, 44);

    ctx.fillStyle = '#E8FCFF';
    ctx.font = 'bold 24px "Noto Sans SC", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(cn, 40, y - 3);

    ctx.fillStyle = '#7CEEFF';
    ctx.font = '12px monospace';
    ctx.fillText(en, 40, y + 14);

    ctx.fillStyle = '#FFBC63';
    ctx.font = 'bold 22px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(price, 326, y + 2);

    // Aroma meter bar
    ctx.fillStyle = 'rgba(56, 232, 255, 0.18)';
    ctx.fillRect(352, y - 6, 126, 12);
    ctx.fillStyle = i % 2 === 0 ? '#38E8FF' : '#C44DFF';
    ctx.fillRect(352, y - 6, 126 * level, 12);
  });

  // Bottom geometric flavor radar & wave chart
  const cx = 118;
  const cy = 432;
  const r = 46;
  ctx.strokeStyle = 'rgba(56, 232, 255, 0.55)';
  ctx.lineWidth = 1.6;
  for (let ring = 1; ring <= 3; ring++) {
    ctx.beginPath();
    for (let k = 0; k <= 6; k++) {
      const a = (k / 6) * Math.PI * 2 - Math.PI / 2;
      const px = cx + Math.cos(a) * ((r * ring) / 3);
      const py = cy + Math.sin(a) * ((r * ring) / 3);
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(196, 77, 255, 0.42)';
  ctx.strokeStyle = '#C44DFF';
  ctx.beginPath();
  const vals = [0.9, 0.65, 0.8, 0.72, 0.95, 0.75];
  vals.forEach((v, k) => {
    const a = (k / 6) * Math.PI * 2 - Math.PI / 2;
    const px = cx + Math.cos(a) * r * v;
    const py = cy + Math.sin(a) * r * v;
    if (k === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Waveform box
  ctx.strokeStyle = '#38E8FF';
  ctx.lineWidth = 2;
  ctx.strokeRect(200, 392, 278, 80);
  ctx.beginPath();
  for (let x = 0; x <= 260; x += 6) {
    const wy = 432 + Math.sin(x * 0.08) * 18 + Math.cos(x * 0.19) * 8;
    if (x === 0) ctx.moveTo(209 + x, wy);
    else ctx.lineTo(209 + x, wy);
  }
  ctx.strokeStyle = '#FFA23A';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  return finalizeTexture(canvas, { repeat: false, srgb: true, anisotropy: 4 });
}

function drawHoloScreenTexture() {
  const w = 512;
  const h = 512;
  const { canvas, ctx } = createCanvas(w, h);

  ctx.clearRect(0, 0, w, h);

  // Subtle translucent gradient wash
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, 'rgba(56, 232, 255, 0.22)');
  grad.addColorStop(0.5, 'rgba(123, 92, 255, 0.16)');
  grad.addColorStop(1.0, 'rgba(196, 77, 255, 0.24)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Hexagonal cyber lattice
  ctx.strokeStyle = 'rgba(56, 232, 255, 0.26)';
  ctx.lineWidth = 1.4;
  const rad = 28;
  const dx = rad * 1.5;
  const dy = rad * Math.sqrt(3);
  for (let row = -1; row < h / dy + 2; row++) {
    for (let col = -1; col < w / dx + 2; col++) {
      const cx = col * dx;
      const cy = row * dy + (col % 2 === 0 ? 0 : dy * 0.5);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const px = cx + Math.cos(a) * rad;
        const py = cy + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }

  // Ornate glowing screen frame
  ctx.strokeStyle = '#38E8FF';
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, w - 36, h - 36);
  ctx.strokeStyle = '#C44DFF';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, w - 64, h - 64);

  // Stylized traditional cloud motifs (祥云)
  const drawCloud = (cx, cy, s, stroke) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-34, 6, 18, Math.PI * 0.5, Math.PI * 1.75);
    ctx.arc(-8, -8, 24, Math.PI * 1.0, Math.PI * 1.95);
    ctx.arc(24, 4, 18, Math.PI * 1.15, Math.PI * 0.5);
    ctx.lineTo(-34, 24);
    ctx.stroke();
    ctx.restore();
  };
  drawCloud(136, 130, 0.9, '#38E8FF');
  drawCloud(374, 382, 0.95, '#C44DFF');
  drawCloud(360, 146, 0.65, '#7B5CFF');

  // Center luminous ring + vertical Chinese emblem
  ctx.save();
  ctx.strokeStyle = '#38E8FF';
  ctx.shadowColor = '#38E8FF';
  ctx.shadowBlur = 16;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 114, 0, Math.PI * 2);
  ctx.stroke();

  ctx.font = 'bold 84px "Noto Serif SC", "Songti SC", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#E8FCFF';
  ctx.fillText('听', w / 2, h / 2 - 42);
  ctx.fillText('雨', w / 2, h / 2 + 46);
  ctx.restore();

  return finalizeTexture(canvas, { repeat: false, srgb: true, anisotropy: 4 });
}

function drawCyberPosterATexture() {
  const w = 256;
  const h = 384;
  const { canvas, ctx } = createCanvas(w, h);

  // Retro vermilion & deep navy poster
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#1A2438');
  bg.addColorStop(0.65, '#2A1B32');
  bg.addColorStop(1, '#121826');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Sun-disc accent
  ctx.fillStyle = '#FF5A32';
  ctx.beginPath();
  ctx.arc(w / 2, 152, 74, 0, Math.PI * 2);
  ctx.fill();

  // Horizontal retro stripes slicing sun disc
  ctx.fillStyle = '#1E2034';
  for (let y = 165; y < 226; y += 12) {
    ctx.fillRect(46, y, w - 92, 4);
  }

  // Stylized teacup silhouette
  ctx.fillStyle = '#38E8FF';
  ctx.fillRect(88, 176, 80, 44);
  ctx.fillRect(78, 224, 100, 8);

  // Border & header
  ctx.strokeStyle = '#FFA23A';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  ctx.fillStyle = '#FFE4B8';
  ctx.font = 'bold 34px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('雨夜特调', w / 2, 58);

  ctx.fillStyle = '#38E8FF';
  ctx.font = 'bold 28px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText('新茶上市', w / 2, 286);

  ctx.fillStyle = '#FFBC63';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('CYBER TEA // NIGHT 09', w / 2, 320);

  // Barcode block
  for (let i = 0; i < 24; i++) {
    ctx.fillStyle = i % 3 === 0 ? '#FFE4B8' : '#38E8FF';
    ctx.fillRect(34 + i * 8, 336, i % 2 === 0 ? 4 : 2, 24);
  }

  return finalizeTexture(canvas, { repeat: false, srgb: true, anisotropy: 4 });
}

function drawCyberPosterBTexture() {
  const w = 256;
  const h = 384;
  const { canvas, ctx } = createCanvas(w, h);

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#1B133A');
  bg.addColorStop(0.55, '#3A195E');
  bg.addColorStop(1, '#0F304A');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Diagonal neon beams
  ctx.fillStyle = 'rgba(56, 232, 255, 0.25)';
  ctx.beginPath();
  ctx.moveTo(0, 120);
  ctx.lineTo(w, 60);
  ctx.lineTo(w, 125);
  ctx.lineTo(0, 185);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#C44DFF';
  ctx.lineWidth = 5;
  ctx.strokeRect(12, 12, w - 24, h - 24);

  ctx.fillStyle = '#38E8FF';
  ctx.font = 'bold 36px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('霓虹茶会', w / 2, 74);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px monospace';
  ctx.fillText('2088 // LIVE', w / 2, 118);

  // Sound wave rings
  ctx.strokeStyle = '#FF5A32';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(w / 2, 224, 24 + i * 16, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = '#FFE08A';
  ctx.font = 'bold 26px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText('电音古筝', w / 2, 326);

  ctx.fillStyle = '#38E8FF';
  ctx.font = '13px monospace';
  ctx.fillText('EAST ALLEY STAGE', w / 2, 354);

  return finalizeTexture(canvas, { repeat: false, srgb: true, anisotropy: 4 });
}

function drawVendingFrontTexture() {
  const w = 512;
  const h = 768;
  const { canvas, ctx } = createCanvas(w, h);
  const rng = createRng(62411);

  // Metallic cyan-blue machine casing
  const body = ctx.createLinearGradient(0, 0, w, h);
  body.addColorStop(0, '#2A76B5');
  body.addColorStop(0.55, '#1D598E');
  body.addColorStop(1, '#133C63');
  ctx.fillStyle = body;
  ctx.fillRect(0, 0, w, h);

  // Top luminous header banner
  ctx.fillStyle = '#0D2640';
  ctx.fillRect(24, 22, w - 48, 56);
  ctx.strokeStyle = '#38E8FF';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 22, w - 48, 56);
  ctx.fillStyle = '#C9F9FF';
  ctx.font = 'bold 28px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('听雨自贩 // COLD & HOT', w / 2, 51);

  // Brightly backlit glass showcase
  const winX = 30;
  const winY = 96;
  const winW = w - 60;
  const winH = 342;
  const winBg = ctx.createLinearGradient(winX, winY, winX, winY + winH);
  winBg.addColorStop(0, '#E8FBFF');
  winBg.addColorStop(0.5, '#C8EEFA');
  winBg.addColorStop(1, '#A6D7EA');
  ctx.fillStyle = winBg;
  ctx.fillRect(winX, winY, winW, winH);

  // 3 shelves of colorful bottles and cans
  const drinkColors = [
    '#32B67A',
    '#F2A83B',
    '#E85242',
    '#38B8E8',
    '#9E5AE8',
    '#E8D458',
    '#4AC49A',
    '#FF7C44',
  ];

  for (let shelf = 0; shelf < 3; shelf++) {
    const sy = winY + 18 + shelf * 108;
    const cols = 8;
    const slotW = (winW - 24) / cols;

    for (let c = 0; c < cols; c++) {
      const bx = winX + 12 + c * slotW + 5;
      const bw = slotW - 10;
      const bh = shelf === 0 ? 64 : 56;
      const by = sy + (72 - bh);
      const col = drinkColors[(shelf * 3 + c) % drinkColors.length];

      // Bottle / can body
      ctx.fillStyle = col;
      ctx.fillRect(bx, by, bw, bh);
      // Label band
      ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
      ctx.fillRect(bx + 2, by + bh * 0.34, bw - 4, bh * 0.28);
      // Bottle cap
      ctx.fillStyle = '#1D293B';
      ctx.fillRect(bx + bw * 0.25, by - 7, bw * 0.5, 7);
      // Gloss highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.fillRect(bx + 3, by + 2, 5, bh - 4);
    }

    // Shelf rail + glowing blue/red selection buttons
    ctx.fillStyle = '#203247';
    ctx.fillRect(winX, sy + 74, winW, 24);
    for (let c = 0; c < cols; c++) {
      const bx = winX + 18 + c * slotW;
      ctx.fillStyle = shelf === 2 && c >= 4 ? '#FF5A32' : '#38E8FF';
      ctx.fillRect(bx, sy + 81, slotW - 18, 10);
    }
  }

  // Glass border & diagonal sheen
  ctx.strokeStyle = '#101D2E';
  ctx.lineWidth = 6;
  ctx.strokeRect(winX, winY, winW, winH);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.beginPath();
  ctx.moveTo(winX, winY + 90);
  ctx.lineTo(winX + 160, winY);
  ctx.lineTo(winX + 240, winY);
  ctx.lineTo(winX, winY + 170);
  ctx.closePath();
  ctx.fill();

  // Middle payment & control panel
  ctx.fillStyle = '#11253B';
  ctx.fillRect(30, 458, w - 60, 102);
  ctx.strokeStyle = '#38E8FF';
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 458, w - 60, 102);

  // Digital price readout
  ctx.fillStyle = '#07131F';
  ctx.fillRect(54, 478, 146, 46);
  ctx.fillStyle = '#38E8FF';
  ctx.font = 'bold 28px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('¥05.00', 127, 504);

  // Glowing NFC / card tap pad
  ctx.fillStyle = '#1E4C78';
  ctx.fillRect(224, 478, 92, 62);
  ctx.strokeStyle = '#C44DFF';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(224, 478, 92, 62);
  ctx.fillStyle = '#E4C2FF';
  ctx.font = 'bold 16px monospace';
  ctx.fillText('TAP', 270, 511);

  // Coin slot & return lever
  ctx.fillStyle = '#8AA4BC';
  ctx.fillRect(352, 482, 24, 54);
  ctx.fillStyle = '#081018';
  ctx.fillRect(361, 492, 6, 30);
  ctx.fillStyle = '#FFA23A';
  ctx.fillRect(408, 488, 46, 42);

  // Lower pickup bin
  ctx.fillStyle = '#0C1A2A';
  ctx.fillRect(54, 594, w - 108, 122);
  ctx.strokeStyle = '#3A74A8';
  ctx.lineWidth = 4;
  ctx.strokeRect(54, 594, w - 108, 122);
  ctx.fillStyle = '#18304A';
  ctx.fillRect(68, 608, w - 136, 48);

  // Subtle decorative bolts
  ctx.fillStyle = 'rgba(180, 224, 255, 0.35)';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(38 + rng() * (w - 76), 742, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeTexture(canvas, { repeat: false, srgb: true, anisotropy: 4 });
}

function drawNeonPriceBoardTexture() {
  const w = 512;
  const h = 256;
  const { canvas, ctx } = createCanvas(w, h);

  ctx.fillStyle = '#101829';
  ctx.fillRect(0, 0, w, h);

  // Neon cyan outer tube & warm amber inner tube
  ctx.save();
  ctx.shadowColor = '#38E8FF';
  ctx.shadowBlur = 14;
  ctx.strokeStyle = '#38E8FF';
  ctx.lineWidth = 5;
  ctx.strokeRect(12, 12, w - 24, h - 24);
  ctx.restore();

  ctx.strokeStyle = '#FFA23A';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, w - 48, h - 48);

  ctx.fillStyle = '#FFBC63';
  ctx.font = 'bold 30px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('听雨茶铺 · 现泡茶饮', w / 2, 62);

  const rows = [
    ['热茶手冲', '¥28', '冷萃青茶', '¥32'],
    ['桂花乌龙', '¥36', '雨夜茶点', '¥18'],
    ['老树普洱', '¥42', '限定茶罐', '¥68'],
  ];

  rows.forEach(([lName, lPrice, rName, rPrice], i) => {
    const y = 114 + i * 44;
    ctx.fillStyle = '#E0FAFF';
    ctx.font = 'bold 22px "Noto Sans SC", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(lName, 44, y);
    ctx.fillText(rName, 276, y);

    ctx.fillStyle = '#38E8FF';
    ctx.font = 'bold 22px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(lPrice, 232, y);
    ctx.fillStyle = '#C44DFF';
    ctx.fillText(rPrice, 468, y);
  });

  return finalizeTexture(canvas, { repeat: false, srgb: true, anisotropy: 4 });
}

function drawCircuitRunesTexture() {
  const w = 512;
  const h = 512;
  const { canvas, ctx } = createCanvas(w, h);
  const rng = createRng(73219);

  ctx.clearRect(0, 0, w, h);

  // Glowing orthogonal circuit traces
  for (let i = 0; i < 28; i++) {
    let x = Math.floor(rng() * 16) * 32 + 16;
    let y = Math.floor(rng() * 16) * 32 + 16;
    const isCyan = rng() > 0.35;
    const col = isCyan ? '#38E8FF' : '#C44DFF';

    ctx.save();
    ctx.strokeStyle = col;
    ctx.shadowColor = col;
    ctx.shadowBlur = 10;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y);

    const segs = 3 + Math.floor(rng() * 4);
    for (let s = 0; s < segs; s++) {
      const dir = Math.floor(rng() * 4);
      const step = (1 + Math.floor(rng() * 3)) * 32;
      if (dir === 0) x += step;
      else if (dir === 1) x -= step;
      else if (dir === 2) y += step;
      else y -= step;
      x = Math.max(16, Math.min(w - 16, x));
      y = Math.max(16, Math.min(h - 16, y));
      ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Terminal node pad
    ctx.fillStyle = '#E8FCFF';
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Stylized digital talisman / seal runes
  const runes = ['雨', '茶', '雷', '水', '云', '静', '道', '润'];
  ctx.font = 'bold 34px "Noto Serif SC", "Songti SC", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < runes.length; i++) {
    const rx = 64 + (i % 4) * 128;
    const ry = 120 + Math.floor(i / 4) * 256;
    const col = i % 2 === 0 ? '#38E8FF' : '#C44DFF';
    ctx.save();
    ctx.strokeStyle = col;
    ctx.shadowColor = col;
    ctx.shadowBlur = 12;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(rx - 28, ry - 28, 56, 56);
    ctx.fillStyle = '#E8FCFF';
    ctx.fillText(runes[i], rx, ry + 2);
    ctx.restore();
  }

  return finalizeTexture(canvas, { repeat: true, srgb: true, anisotropy: 4 });
}

function drawTeaBannerTexture() {
  const w = 256;
  const h = 512;
  const { canvas, ctx } = createCanvas(w, h);
  const rng = createRng(84107);

  // Indigo-violet dyed linen banner
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#2B3654');
  bg.addColorStop(0.5, '#3A3E68');
  bg.addColorStop(1, '#262E4A');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Woven cloth texture lines
  for (let y = 0; y < h; y += 4) {
    ctx.fillStyle = `rgba(255, 255, 255, ${(0.015 + rng() * 0.025).toFixed(3)})`;
    ctx.fillRect(0, y, w, 1);
  }

  // Decorative gold-cream borders
  ctx.strokeStyle = '#E8C688';
  ctx.lineWidth = 6;
  ctx.strokeRect(16, 18, w - 32, h - 36);
  ctx.strokeStyle = '#38E8FF';
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 28, w - 52, h - 56);

  // Main calligraphic character "茶"
  ctx.save();
  ctx.font = 'bold 138px "Noto Serif SC", "Songti SC", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = '#FFA23A';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#FFF1D2';
  ctx.fillText('茶', w / 2, 186);

  // Subtitle "茗香"
  ctx.shadowBlur = 6;
  ctx.font = 'bold 52px "Noto Serif SC", "Songti SC", serif';
  ctx.fillStyle = '#9CEEFF';
  ctx.fillText('茗', w / 2, 330);
  ctx.fillText('香', w / 2, 398);
  ctx.restore();

  // Red seal stamp
  ctx.fillStyle = '#C93A2B';
  ctx.fillRect(w / 2 - 18, 434, 36, 36);
  ctx.strokeStyle = '#FFE4B8';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(w / 2 - 15, 437, 30, 30);

  return finalizeTexture(canvas, { repeat: false, srgb: true, anisotropy: 4 });
}

/**
 * Creates the full procedural texture bank (deterministic Canvas2D + toon DataTextures).
 */
export function createTextureBank() {
  const streetPuddles = [
    { x: 0.50, y: 0.42, rx: 0.16, ry: 0.14, rot: 0.2, peak: 0.84 },
    { x: 0.72, y: 0.52, rx: 0.18, ry: 0.12, rot: -0.15, peak: 0.85 },
    { x: 0.28, y: 0.62, rx: 0.15, ry: 0.11, rot: 0.35, peak: 0.80 },
    { x: 0.86, y: 0.32, rx: 0.12, ry: 0.16, rot: 0.1, peak: 0.79 },
    { x: 0.16, y: 0.36, rx: 0.11, ry: 0.10, rot: -0.25, peak: 0.76 },
    { x: 0.62, y: 0.76, rx: 0.14, ry: 0.09, rot: 0.08, peak: 0.82 },
    { x: 0.40, y: 0.78, rx: 0.11, ry: 0.08, rot: -0.12, peak: 0.78 },
  ];

  const courtyardPuddles = [
    { x: 0.76, y: 0.54, rx: 0.17, ry: 0.15, rot: 0.15, peak: 0.84 },
    { x: 0.48, y: 0.62, rx: 0.16, ry: 0.14, rot: -0.2, peak: 0.82 },
    { x: 0.60, y: 0.28, rx: 0.14, ry: 0.12, rot: 0.3, peak: 0.78 },
    { x: 0.32, y: 0.40, rx: 0.13, ry: 0.11, rot: -0.1, peak: 0.76 },
    { x: 0.70, y: 0.82, rx: 0.14, ry: 0.10, rot: 0.05, peak: 0.81 },
  ];

  const bank = {
    roofTile: drawRoofTileTexture(),
    stonePaving: drawStonePavingTexture(),
    streetWetMask: drawWetMaskTexture(91011, streetPuddles, 10, 6),
    courtyardWetMask: drawWetMaskTexture(91029, courtyardPuddles, 8, 7),
    plasterWall: drawPlasterWallTexture(),
    greyBrick: drawGreyBrickTexture(),
    warmWood: drawWarmWoodTexture(),
    plaqueTingYu: drawPlaqueTingYuTexture(),
    holoAlleySign: drawHoloAlleySignTexture(),
    holoTeaMenu: drawHoloTeaMenuTexture(),
    holoScreen: drawHoloScreenTexture(),
    cyberPosterA: drawCyberPosterATexture(),
    cyberPosterB: drawCyberPosterBTexture(),
    vendingFront: drawVendingFrontTexture(),
    neonPriceBoard: drawNeonPriceBoardTexture(),
    circuitRunes: drawCircuitRunesTexture(),
    teaBanner: drawTeaBannerTexture(),
    toonGradient3: createToonGradientTexture(3),
    toonGradient4: createToonGradientTexture(4),
  };

  bank.dispose = () => {
    for (const [key, value] of Object.entries(bank)) {
      if (key !== 'dispose' && value && typeof value.dispose === 'function') {
        value.dispose();
      }
    }
  };

  return bank;
}
