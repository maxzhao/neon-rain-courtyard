import * as THREE from 'three';
import { ANCHORS, ELEVATIONS, PALETTE, ZONES } from '../core/layout.js';
import {
  addEdgeOutline,
  addHullOutline,
  createRainStreakMaterial,
  createToonMaterial,
} from '../core/toonPipeline.js';

// ---------------------------------------------------------------------------
// Math & Geometry Utilities
// ---------------------------------------------------------------------------

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Traditional Chinese Juzhe (举折) concave roof slope profile.
 * Steep near the ridge (v = 0), sweeping smoothly shallower toward the eave (v = 1).
 */
function juzheCurve(v) {
  return 0.26 * v + 0.74 * (1 - Math.pow(1 - v, 1.68));
}

/**
 * Wing-tip corner uplift factor (翼角起翘) near both |u| -> 1 and v -> 1.
 */
function cornerWingFactor(uAbs, v) {
  const cu = smoothstep(0.46, 1.0, uAbs);
  const cv = smoothstep(0.30, 1.0, v);
  return Math.pow(cu, 1.7) * Math.pow(cv, 1.55);
}

/**
 * Builds a single-sided parametric surface BufferGeometry over a (segU x segV) grid.
 * Automatically verifies triangle winding against expectedUpY (+1 for top surfaces,
 * -1 for downward soffits) so faces are never inverted.
 */
function createParametricSurfaceGeometry(
  segU,
  segV,
  evalPoint,
  { expectedUpY = 1, uvScaleU = 1, uvScaleV = 1 } = {}
) {
  const cols = segU + 1;
  const rows = segV + 1;
  const positions = new Float32Array(cols * rows * 3);
  const uvs = new Float32Array(cols * rows * 2);

  let pIdx = 0;
  let uvIdx = 0;
  for (let j = 0; j < rows; j++) {
    const v = j / segV;
    for (let i = 0; i < cols; i++) {
      const u = (i / segU) * 2 - 1;
      const pt = evalPoint(u, v);
      positions[pIdx++] = pt[0];
      positions[pIdx++] = pt[1];
      positions[pIdx++] = pt[2];
      uvs[uvIdx++] = (i / segU) * uvScaleU;
      uvs[uvIdx++] = v * uvScaleV;
    }
  }

  // Test winding at the center quad
  const mi = Math.floor(segU / 2);
  const mj = Math.floor(segV / 2);
  const idxA = mj * cols + mi;
  const idxB = (mj + 1) * cols + mi;
  const idxC = (mj + 1) * cols + (mi + 1);

  const ax = positions[idxA * 3];
  const ay = positions[idxA * 3 + 1];
  const az = positions[idxA * 3 + 2];
  const bx = positions[idxB * 3];
  const by = positions[idxB * 3 + 1];
  const bz = positions[idxB * 3 + 2];
  const cx = positions[idxC * 3];
  const cy = positions[idxC * 3 + 1];
  const cz = positions[idxC * 3 + 2];

  const e1x = bx - ax;
  const e1y = by - ay;
  const e1z = bz - az;
  const e2x = cx - ax;
  const e2y = cy - ay;
  const e2z = cz - az;
  // Cross e1 x e2 -> y component
  const ny = e1z * e2x - e1x * e2z;
  const flip = ny * expectedUpY < 0;

  const indices = [];
  for (let j = 0; j < segV; j++) {
    for (let i = 0; i < segU; i++) {
      const a = j * cols + i;
      const b = (j + 1) * cols + i;
      const c = (j + 1) * cols + (i + 1);
      const d = j * cols + (i + 1);
      if (!flip) {
        indices.push(a, b, c, a, c, d);
      } else {
        indices.push(a, c, b, a, d, c);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Merges an array of indexed or non-indexed BufferGeometries sharing
 * (position, normal, uv) into a single BufferGeometry for clean batching.
 */
function mergeBufferGeometries(geometries) {
  let totalVerts = 0;
  let totalIndices = 0;
  const prepared = geometries.map((g) => {
    const pos = g.attributes.position;
    if (!g.attributes.normal) g.computeVertexNormals();
    const idx = g.index;
    totalVerts += pos.count;
    totalIndices += idx ? idx.count : pos.count;
    return g;
  });

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const indices = new Uint32Array(totalIndices);

  let vOffset = 0;
  let iOffset = 0;
  for (const g of prepared) {
    const pos = g.attributes.position;
    const norm = g.attributes.normal;
    const uv = g.attributes.uv;
    const count = pos.count;

    positions.set(pos.array, vOffset * 3);
    normals.set(norm.array, vOffset * 3);
    if (uv) {
      uvs.set(uv.array, vOffset * 2);
    }

    if (g.index) {
      const arr = g.index.array;
      for (let k = 0; k < arr.length; k++) {
        indices[iOffset++] = arr[k] + vOffset;
      }
    } else {
      for (let k = 0; k < count; k++) {
        indices[iOffset++] = vOffset + k;
      }
    }

    vOffset += count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  merged.setIndex(new THREE.BufferAttribute(indices, 1));
  return merged;
}

/**
 * Builds a profiled ribbon/arch along an array of 3D centerline points.
 * Used for 3D cylindrical roof tile ribs (筒瓦垄) and diagonal hip ridges (垂脊).
 */
function createArchedRibGeometry(points, { halfWidth = 0.042, height = 0.048, profileSteps = 4 } = {}) {
  const n = points.length;
  const cols = profileSteps + 1;
  const positions = new Float32Array(n * cols * 3);
  const uvs = new Float32Array(n * cols * 2);
  const indices = [];

  const tangent = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const side = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const p = new THREE.Vector3();

  for (let i = 0; i < n; i++) {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(n - 1, i + 1)];
    tangent.set(next[0] - prev[0], next[1] - prev[1], next[2] - prev[2]).normalize();
    side.crossVectors(up, tangent);
    if (side.lengthSq() < 1e-6) {
      side.set(1, 0, 0);
    } else {
      side.normalize();
    }
    normal.crossVectors(tangent, side).normalize();
    if (normal.y < 0) {
      normal.negate();
      side.negate();
    }

    const vCoord = i / (n - 1);
    for (let s = 0; s < cols; s++) {
      const frac = s / profileSteps; // 0 .. 1
      const angle = Math.PI * (1 - frac); // PI .. 0
      const localSide = Math.cos(angle) * halfWidth;
      const localUp = Math.sin(angle) * height;

      p.set(points[i][0], points[i][1], points[i][2])
        .addScaledVector(side, localSide)
        .addScaledVector(normal, localUp);

      const idx = i * cols + s;
      positions[idx * 3] = p.x;
      positions[idx * 3 + 1] = p.y;
      positions[idx * 3 + 2] = p.z;
      uvs[idx * 2] = frac;
      uvs[idx * 2 + 1] = vCoord;
    }
  }

  for (let i = 0; i < n - 1; i++) {
    for (let s = 0; s < profileSteps; s++) {
      const a = i * cols + s;
      const b = (i + 1) * cols + s;
      const c = (i + 1) * cols + (s + 1);
      const d = i * cols + (s + 1);
      indices.push(a, b, c, a, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a vertical fascia strip connecting an upper 3D polyline to a lower shifted polyline.
 */
function createFasciaStripGeometry(topPoints, thickness) {
  const n = topPoints.length;
  const positions = new Float32Array(n * 2 * 3);
  const uvs = new Float32Array(n * 2 * 2);
  const indices = [];

  for (let i = 0; i < n; i++) {
    const [x, y, z] = topPoints[i];
    const u = i / (n - 1);
    const iTop = i * 2;
    const iBot = i * 2 + 1;

    positions[iTop * 3] = x;
    positions[iTop * 3 + 1] = y;
    positions[iTop * 3 + 2] = z;
    uvs[iTop * 2] = u;
    uvs[iTop * 2 + 1] = 1;

    positions[iBot * 3] = x;
    positions[iBot * 3 + 1] = y - thickness;
    positions[iBot * 3 + 2] = z;
    uvs[iBot * 2] = u;
    uvs[iBot * 2 + 1] = 0;
  }

  for (let i = 0; i < n - 1; i++) {
    const a = i * 2;
    const b = i * 2 + 1;
    const c = (i + 1) * 2 + 1;
    const d = (i + 1) * 2;
    indices.push(a, b, c, a, c, d);
    // Double-face fascia strips slightly via DoubleSide material or explicit outward order
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Helper to create a box mesh with world-scaled UVs on side/top faces
 * so tiled textures (brick, wood, plaster) keep uniform density without
 * mutating shared Texture.repeat.
 */
function createBox(w, h, d, material, {
  name = '',
  uvScale = null,
  clampV = false,
  castShadow = true,
  receiveShadow = true,
} = {}) {
  const geo = new THREE.BoxGeometry(w, h, d);
  if (uvScale) {
    const uv = geo.attributes.uv;
    const norm = geo.attributes.normal;
    for (let i = 0; i < uv.count; i++) {
      const nx = Math.abs(norm.getX(i));
      const ny = Math.abs(norm.getY(i));
      const u = uv.getX(i);
      const v = uv.getY(i);
      if (nx > 0.5) {
        uv.setXY(i, u * (d / uvScale), clampV ? v : v * (h / uvScale));
      } else if (ny > 0.5) {
        uv.setXY(i, u * (w / uvScale), clampV ? v : v * (d / uvScale));
      } else {
        uv.setXY(i, u * (w / uvScale), clampV ? v : v * (h / uvScale));
      }
    }
    uv.needsUpdate = true;
  }
  const mesh = new THREE.Mesh(geo, material);
  if (name) mesh.name = name;
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  return mesh;
}

// ---------------------------------------------------------------------------
// Parametric Chinese Flying-Eave Roof Builder (飞檐青瓦屋顶)
// ---------------------------------------------------------------------------

/**
 * Builds a complete high-detail curved Chinese hip/semi-hip roof centered at local (0, 0, 0)
 * with its main ridge running along local X. Rotate the returned group by Math.PI / 2 around Y
 * for North-South ridges (like East Wing).
 */
function buildChineseRoof({
  name = 'ChineseRoof',
  ridgeHalfXNeg,
  ridgeHalfXPos,
  eaveHalfXNeg,
  eaveHalfXPos,
  eaveHalfZPos,
  eaveHalfZNeg,
  eaveY,
  ridgeY,
  uplift = 0.34,
  cornerFlare = 0.24,
  deckThickness = 0.085,
  tileSpacing = 0.24,
  rafterSpacing = 0.44,
  includeDougong = true,
  dougongCountX = 5,
  // Optional per-slope maxV(u) clamp used for clean L-junction tucking without interior poke-through
  posZMaxV = null,
  negZMaxV = null,
  materials,
}) {
  const root = new THREE.Group();
  root.name = name;

  const heightSpan = ridgeY - eaveY;
  const segU = 22;
  const segV = 12;
  const hipSegW = 14;

  // Unified evaluation functions ensuring exact mathematical continuity along all 4 hip seams
  const evalLongSlope = (sideSign, u, vRaw) => {
    const clampFn = sideSign > 0 ? posZMaxV : negZMaxV;
    const v = clampFn ? vRaw * clampFn(u) : vRaw;
    const uAbs = Math.abs(u);
    const wing = cornerWingFactor(uAbs, v);

    const xNeg = -lerp(ridgeHalfXNeg, eaveHalfXNeg, v) - cornerFlare * Math.pow(v, 2.1);
    const xPos = lerp(ridgeHalfXPos, eaveHalfXPos, v) + cornerFlare * Math.pow(v, 2.1);
    const x = lerp(xNeg, xPos, (u + 1) * 0.5);

    const halfZ = sideSign > 0 ? eaveHalfZPos : eaveHalfZNeg;
    const zMag = v * halfZ + cornerFlare * 0.62 * Math.pow(uAbs, 2.1) * Math.pow(v, 2.0);
    const z = sideSign * zMag;

    const y = ridgeY - heightSpan * juzheCurve(v) + uplift * wing;
    return [x, y, z];
  };

  const evalHipSlope = (endSign, w, vRaw) => {
    // Proportionally remap hip ends when adjacent slope is tucked near L-junction
    const clampFn = w >= 0 ? posZMaxV : negZMaxV;
    const edgeVLimit = clampFn ? clampFn(endSign) : 1.0;
    const v = vRaw * lerp(1.0, edgeVLimit, smoothstep(0.15, 0.95, Math.abs(w)));
    const wAbs = Math.abs(w);
    const wing = cornerWingFactor(wAbs, v);

    const rHalf = endSign < 0 ? ridgeHalfXNeg : ridgeHalfXPos;
    const eHalf = endSign < 0 ? eaveHalfXNeg : eaveHalfXPos;
    const xMag = lerp(rHalf, eHalf, v) + cornerFlare * Math.pow(wAbs, 2.1) * Math.pow(v, 2.1);
    const x = endSign * xMag;

    const halfZ = w >= 0 ? eaveHalfZPos : eaveHalfZNeg;
    const z = w * (v * halfZ + cornerFlare * 0.62 * Math.pow(v, 2.0));

    const y = ridgeY - heightSpan * juzheCurve(v) + uplift * wing;
    return [x, y, z];
  };

  const deckGeos = [];
  const soffitGeos = [];
  const fasciaGeos = [];
  const ribGeos = [];
  const eaveMedallionPositions = [];

  const totalSpanX = eaveHalfXNeg + eaveHalfXPos;
  const totalSpanZ = eaveHalfZNeg + eaveHalfZPos;

  // 1. Main +Z and -Z slopes (top glazed tile deck + dark underside soffit + outer fascia)
  for (const sideSign of [1, -1]) {
    const halfZ = sideSign > 0 ? eaveHalfZPos : eaveHalfZNeg;
    const uvU = Math.max(2, Math.round(totalSpanX / 1.45));
    const uvV = Math.max(1.5, halfZ / 1.35);

    deckGeos.push(
      createParametricSurfaceGeometry(
        segU,
        segV,
        (u, v) => evalLongSlope(sideSign, u, v),
        { expectedUpY: 1, uvScaleU: uvU, uvScaleV: uvV }
      )
    );

    soffitGeos.push(
      createParametricSurfaceGeometry(
        segU,
        segV,
        (u, v) => {
          const p = evalLongSlope(sideSign, u, v);
          return [p[0], p[1] - deckThickness, p[2]];
        },
        { expectedUpY: -1, uvScaleU: uvU, uvScaleV: uvV }
      )
    );

    // Eave fascia rim
    const edgePts = [];
    for (let i = 0; i <= segU; i++) {
      const u = (i / segU) * 2 - 1;
      edgePts.push(evalLongSlope(sideSign, u, 1.0));
    }
    fasciaGeos.push(createFasciaStripGeometry(edgePts, deckThickness));

    // 3D cylindrical tile ribs (立体筒瓦垄) down the slope
    const ribCount = Math.max(8, Math.round(totalSpanX / tileSpacing));
    for (let r = 1; r < ribCount; r++) {
      const u = (r / ribCount) * 2 - 1;
      const pts = [];
      const steps = 8;
      for (let k = 0; k <= steps; k++) {
        const v = k / steps;
        const p = evalLongSlope(sideSign, u, v);
        pts.push([p[0], p[1] + 0.008, p[2]]);
      }
      ribGeos.push(
        createArchedRibGeometry(pts, {
          halfWidth: 0.036,
          height: 0.044,
          profileSteps: 3,
        })
      );
      // Drip-tile medallion at eave edge (only on unclipped full-eave edges)
      const clampFn = sideSign > 0 ? posZMaxV : negZMaxV;
      if (!clampFn || clampFn(u) > 0.96) {
        const tip = pts[pts.length - 1];
        eaveMedallionPositions.push({
          pos: tip,
          rotY: sideSign > 0 ? 0 : Math.PI,
        });
      }
    }
  }

  // 2. Hip slopes (-X and +X)
  for (const endSign of [-1, 1]) {
    const rHalf = endSign < 0 ? ridgeHalfXNeg : ridgeHalfXPos;
    const eHalf = endSign < 0 ? eaveHalfXNeg : eaveHalfXPos;
    if (eHalf - rHalf < 0.08) continue;

    const uvU = Math.max(2, Math.round(totalSpanZ / 1.45));
    const uvV = Math.max(1.2, (eHalf - rHalf) / 1.35);

    deckGeos.push(
      createParametricSurfaceGeometry(
        hipSegW,
        segV,
        (w, v) => evalHipSlope(endSign, w, v),
        { expectedUpY: 1, uvScaleU: uvU, uvScaleV: uvV }
      )
    );

    soffitGeos.push(
      createParametricSurfaceGeometry(
        hipSegW,
        segV,
        (w, v) => {
          const p = evalHipSlope(endSign, w, v);
          return [p[0], p[1] - deckThickness, p[2]];
        },
        { expectedUpY: -1, uvScaleU: uvU, uvScaleV: uvV }
      )
    );

    const edgePts = [];
    for (let i = 0; i <= hipSegW; i++) {
      const w = (i / hipSegW) * 2 - 1;
      edgePts.push(evalHipSlope(endSign, w, 1.0));
    }
    fasciaGeos.push(createFasciaStripGeometry(edgePts, deckThickness));

    // Hip slope 3D tile ribs
    const hipRibs = Math.max(5, Math.round(totalSpanZ / (tileSpacing * 1.15)));
    for (let r = 1; r < hipRibs; r++) {
      const w = (r / hipRibs) * 2 - 1;
      const pts = [];
      const steps = 7;
      for (let k = 0; k <= steps; k++) {
        const v = k / steps;
        const p = evalHipSlope(endSign, w, v);
        pts.push([p[0], p[1] + 0.008, p[2]]);
      }
      ribGeos.push(
        createArchedRibGeometry(pts, {
          halfWidth: 0.034,
          height: 0.042,
          profileSteps: 3,
        })
      );
      const tip = pts[pts.length - 1];
      eaveMedallionPositions.push({
        pos: tip,
        rotY: endSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5,
      });
    }
  }

  // Merge roof surface, soffit, fascia, and 3D tile ribs into clean meshes
  const deckMesh = new THREE.Mesh(mergeBufferGeometries(deckGeos), materials.roofDeck);
  deckMesh.name = `${name}_deck`;
  deckMesh.castShadow = true;
  deckMesh.receiveShadow = true;
  root.add(deckMesh);

  const soffitMesh = new THREE.Mesh(mergeBufferGeometries(soffitGeos), materials.roofSoffit);
  soffitMesh.name = `${name}_soffit`;
  soffitMesh.castShadow = false;
  soffitMesh.receiveShadow = true;
  root.add(soffitMesh);

  const fasciaMesh = new THREE.Mesh(mergeBufferGeometries(fasciaGeos), materials.roofFascia);
  fasciaMesh.name = `${name}_fascia`;
  fasciaMesh.castShadow = true;
  fasciaMesh.receiveShadow = true;
  root.add(fasciaMesh);

  const ribsMesh = new THREE.Mesh(mergeBufferGeometries(ribGeos), materials.roofRibs);
  ribsMesh.name = `${name}_tileRibs`;
  ribsMesh.castShadow = true;
  ribsMesh.receiveShadow = true;
  ribsMesh.userData.noOutline = true; // Subtle rib shadows + deck outline keep anime read crisp
  root.add(ribsMesh);

  // Drip-tile circular medallions (瓦当) along eave edge using InstancedMesh for efficiency
  if (eaveMedallionPositions.length > 0) {
    const medGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.03, 7);
    medGeo.rotateX(Math.PI * 0.5);
    const medInst = new THREE.InstancedMesh(
      medGeo,
      materials.roofTrim,
      eaveMedallionPositions.length
    );
    medInst.name = `${name}_wadang`;
    medInst.userData.noOutline = true;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < eaveMedallionPositions.length; i++) {
      const { pos, rotY } = eaveMedallionPositions[i];
      dummy.position.set(pos[0], pos[1] - 0.012, pos[2]);
      dummy.rotation.set(0, rotY, 0);
      dummy.updateMatrix();
      medInst.setMatrixAt(i, dummy.matrix);
    }
    medInst.instanceMatrix.needsUpdate = true;
    root.add(medInst);
  }

  // 3. Main Ridge Beam (正脊) + Crown Highlight Strip + Upturned Finials (吻兽)
  const ridgeLen = ridgeHalfXNeg + ridgeHalfXPos + 0.14;
  const ridgeCenterX = (ridgeHalfXPos - ridgeHalfXNeg) * 0.5;
  const ridgeGroup = new THREE.Group();
  ridgeGroup.name = `${name}_ridges`;

  const mainRidgeBase = createBox(ridgeLen, 0.15, 0.17, materials.roofRidge, {
    name: `${name}_mainRidge`,
  });
  mainRidgeBase.position.set(ridgeCenterX, ridgeY + 0.06, 0);
  ridgeGroup.add(mainRidgeBase);

  const mainRidgeCap = createBox(ridgeLen + 0.06, 0.055, 0.21, materials.roofTrim, {
    name: `${name}_mainRidgeCap`,
  });
  mainRidgeCap.position.set(ridgeCenterX, ridgeY + 0.155, 0);
  ridgeGroup.add(mainRidgeCap);

  // Sculpted stylized Chiwen / upturned ridge-end finials (脊端翘尾吻兽)
  for (const endSign of [-1, 1]) {
    const endX = endSign < 0 ? -ridgeHalfXNeg : ridgeHalfXPos;
    const finial = new THREE.Group();
    finial.name = `${name}_finial_${endSign < 0 ? 'neg' : 'pos'}`;
    finial.position.set(endX, ridgeY + 0.14, 0);

    const body = createBox(0.16, 0.22, 0.16, materials.roofRidge);
    body.position.set(endSign * 0.04, 0.08, 0);
    body.rotation.z = -endSign * 0.18;
    finial.add(body);

    const tail = createBox(0.11, 0.18, 0.11, materials.roofTrim);
    tail.position.set(endSign * 0.11, 0.22, 0);
    tail.rotation.z = -endSign * 0.52;
    finial.add(tail);

    const tip = createBox(0.06, 0.11, 0.08, materials.roofTrim);
    tip.position.set(endSign * 0.15, 0.31, 0);
    tip.rotation.z = -endSign * 0.85;
    finial.add(tip);

    ridgeGroup.add(finial);
  }

  // 4. Diagonal Hip Ridges (垂脊/戗脊) + Corner Finial Horns (翘角)
  const hipRidgeGeos = [];
  for (const sideSign of [1, -1]) {
    for (const endSign of [-1, 1]) {
      const clampFn = sideSign > 0 ? posZMaxV : negZMaxV;
      const maxV = clampFn ? clampFn(endSign) : 1.0;
      const pts = [];
      const steps = 12;
      for (let k = 0; k <= steps; k++) {
        const v = (k / steps) * maxV;
        const p = evalLongSlope(sideSign, endSign, v);
        pts.push([p[0], p[1] + 0.032, p[2]]);
      }
      hipRidgeGeos.push(
        createArchedRibGeometry(pts, {
          halfWidth: 0.068,
          height: 0.078,
          profileSteps: 4,
        })
      );

      // Upturned miniature dragon-horn finial at each unclipped flying wing corner
      if (maxV > 0.95) {
        const tip = pts[pts.length - 1];
        const prev = pts[pts.length - 2];
        const dirX = tip[0] - prev[0];
        const dirZ = tip[2] - prev[2];
        const angleY = Math.atan2(dirX, dirZ);

        const cornerHorn = new THREE.Group();
        cornerHorn.position.set(tip[0], tip[1] + 0.03, tip[2]);
        cornerHorn.rotation.y = angleY;

        const hornBase = createBox(0.075, 0.14, 0.12, materials.roofRidge);
        hornBase.position.set(0, 0.06, 0.03);
        hornBase.rotation.x = -0.58;
        cornerHorn.add(hornBase);

        const hornTip = createBox(0.048, 0.11, 0.065, materials.roofTrim);
        hornTip.position.set(0, 0.16, 0.08);
        hornTip.rotation.x = -0.35;
        cornerHorn.add(hornTip);

        ridgeGroup.add(cornerHorn);
      }
    }
  }

  const hipRidgesMesh = new THREE.Mesh(
    mergeBufferGeometries(hipRidgeGeos),
    materials.roofRidge
  );
  hipRidgesMesh.name = `${name}_hipRidges`;
  hipRidgesMesh.castShadow = true;
  hipRidgesMesh.receiveShadow = true;
  ridgeGroup.add(hipRidgesMesh);
  root.add(ridgeGroup);

  // 5. Under-Eave Wooden Rafters (檐下木椽) & Dougong Brackets (斗拱挑檐)
  const woodworkGroup = new THREE.Group();
  woodworkGroup.name = `${name}_eaveWoodwork`;

  // Rafters along +Z and -Z eaves (InstancedMesh for crisp rhythm & zero bloat)
  const rafterTransforms = [];
  for (const sideSign of [1, -1]) {
    const clampFn = sideSign > 0 ? posZMaxV : negZMaxV;
    const count = Math.max(6, Math.round(totalSpanX / rafterSpacing));
    for (let i = 1; i < count; i++) {
      const u = (i / count) * 2 - 1;
      if (clampFn && clampFn(u) < 0.92) continue;
      const pInner = evalLongSlope(sideSign, u, 0.72);
      const pOuter = evalLongSlope(sideSign, u, 0.99);
      const mid = new THREE.Vector3(
        (pInner[0] + pOuter[0]) * 0.5,
        (pInner[1] + pOuter[1]) * 0.5 - deckThickness - 0.032,
        (pInner[2] + pOuter[2]) * 0.5
      );
      const delta = new THREE.Vector3(
        pOuter[0] - pInner[0],
        pOuter[1] - pInner[1],
        pOuter[2] - pInner[2]
      );
      const len = delta.length();
      const quat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 0, 1),
        delta.clone().normalize()
      );
      rafterTransforms.push({ pos: mid, quat, len });
    }
  }

  if (rafterTransforms.length > 0) {
    const rafterGeo = new THREE.BoxGeometry(0.052, 0.055, 1.0);
    const rafterInst = new THREE.InstancedMesh(
      rafterGeo,
      materials.darkWood,
      rafterTransforms.length
    );
    rafterInst.name = `${name}_rafters`;
    rafterInst.userData.noOutline = true;
    const m = new THREE.Matrix4();
    const s = new THREE.Vector3();
    for (let i = 0; i < rafterTransforms.length; i++) {
      const rt = rafterTransforms[i];
      s.set(1, 1, rt.len);
      m.compose(rt.pos, rt.quat, s);
      rafterInst.setMatrixAt(i, m);
    }
    rafterInst.instanceMatrix.needsUpdate = true;
    woodworkGroup.add(rafterInst);
  }

  // Stylized Dougong bracket clusters (斗拱挑檐) along primary visible eaves
  if (includeDougong && dougongCountX >= 2) {
    for (const sideSign of [1, -1]) {
      const clampFn = sideSign > 0 ? posZMaxV : negZMaxV;
      for (let i = 0; i < dougongCountX; i++) {
        const u = lerp(-0.76, 0.76, i / (dougongCountX - 1));
        if (clampFn && clampFn(u) < 0.92) continue;
        const pWall = evalLongSlope(sideSign, u, 0.80);
        const dg = new THREE.Group();
        dg.position.set(pWall[0], eaveY - 0.14, pWall[2] - sideSign * 0.04);

        const cap = createBox(0.18, 0.075, 0.18, materials.warmWood);
        dg.add(cap);

        const arm1 = createBox(0.32, 0.06, 0.12, materials.darkWood);
        arm1.position.set(0, 0.06, sideSign * 0.05);
        dg.add(arm1);

        const arm2 = createBox(0.42, 0.055, 0.14, materials.warmWood);
        arm2.position.set(0, 0.115, sideSign * 0.12);
        dg.add(arm2);

        const armCross = createBox(0.10, 0.06, 0.34, materials.darkWood);
        armCross.position.set(0, 0.085, sideSign * 0.11);
        dg.add(armCross);

        woodworkGroup.add(dg);
      }
    }
  }

  root.add(woodworkGroup);
  return root;
}

// ---------------------------------------------------------------------------
// Decorative Architectural Primitives (漏窗, 雀替, 柱础, 竹帘, 苔藓)
// ---------------------------------------------------------------------------

/**
 * Builds a traditional Chinese open-view lattice window (镂空木格窗) with
 * outer stile frame, decorative corner frets (回纹角花) that leave a generous
 * central sightline, plus a clear misty rain glass pane.
 */
function buildOpenLatticeWindow({
  width,
  height,
  thickness = 0.07,
  woodMat,
  accentWoodMat,
  glassMat,
  rainStreakMat = null,
  rainStreakOffsetZ = 0.045,
}) {
  const group = new THREE.Group();
  const frameT = 0.065;

  // Outer perimeter frame
  const topBar = createBox(width, frameT, thickness, woodMat);
  topBar.position.set(0, height * 0.5 - frameT * 0.5, 0);
  group.add(topBar);

  const botBar = createBox(width, frameT, thickness, woodMat);
  botBar.position.set(0, -height * 0.5 + frameT * 0.5, 0);
  group.add(botBar);

  const leftBar = createBox(frameT, height - frameT * 2, thickness, woodMat);
  leftBar.position.set(-width * 0.5 + frameT * 0.5, 0, 0);
  group.add(leftBar);

  const rightBar = createBox(frameT, height - frameT * 2, thickness, woodMat);
  rightBar.position.set(width * 0.5 - frameT * 0.5, 0, 0);
  group.add(rightBar);

  // Inner slender perimeter rail creating classic Chinese double-frame lattice
  const inset = 0.18;
  const mulT = 0.028;
  const innerW = width - frameT * 2;
  const innerH = height - frameT * 2;

  // Vertical mullions flanking the generous open center view
  for (const sx of [-1, 1]) {
    const mx = sx * (innerW * 0.5 - inset);
    const vMullion = createBox(mulT, innerH, thickness * 0.62, accentWoodMat);
    vMullion.position.set(mx, 0, 0);
    group.add(vMullion);
  }

  // Upper & lower horizontal transom bars
  for (const sy of [-1, 1]) {
    const my = sy * (innerH * 0.5 - inset);
    const hMullion = createBox(innerW, mulT, thickness * 0.62, accentWoodMat);
    hMullion.position.set(0, my, 0);
    group.add(hMullion);
  }

  // Corner fretwork L-hooks (classic Chinese 回纹 corner accents)
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cx = sx * (innerW * 0.5 - inset * 0.5);
      const cy = sy * (innerH * 0.5 - inset * 0.5);
      const crossA = createBox(inset * 0.72, mulT * 0.85, thickness * 0.55, accentWoodMat);
      crossA.position.set(cx, cy, 0);
      group.add(crossA);

      const crossB = createBox(mulT * 0.85, inset * 0.72, thickness * 0.55, accentWoodMat);
      crossB.position.set(cx, cy, 0);
      group.add(crossB);
    }
  }

  // Central ultra-clear rain-mist glass pane (never obscures interior warm lighting)
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(innerW, innerH),
    glassMat
  );
  glass.name = 'WindowGlass';
  glass.userData.noOutline = true;
  glass.castShadow = false;
  glass.receiveShadow = false;
  group.add(glass);

  // Optional animated rainwater streak overlay on exterior glass surface
  if (rainStreakMat) {
    const streak = new THREE.Mesh(
      new THREE.PlaneGeometry(innerW * 0.96, innerH * 0.96),
      rainStreakMat
    );
    streak.name = 'WindowRainStreaks';
    streak.position.z = rainStreakOffsetZ;
    streak.userData.noOutline = true;
    streak.castShadow = false;
    streak.receiveShadow = false;
    streak.renderOrder = 2;
    group.add(streak);
  }

  return group;
}

/**
 * Builds a hollow traditional Chinese octagonal / begonia-style garden wall leak window (雕花漏窗)
 * installed inside an actual wall aperture so viewers can see right through into the courtyard.
 */
function buildGardenLeakWindow({
  width,
  height,
  depth = 0.28,
  style = 'octagon', // 'octagon' | 'begonia'
  stoneMat,
  woodMat,
}) {
  const group = new THREE.Group();
  const frameT = 0.055;
  const barD = depth + 0.03;

  // Outer grey-stone aperture trim
  const top = createBox(width + 0.06, frameT, barD, stoneMat);
  top.position.set(0, height * 0.5 - frameT * 0.35, 0);
  group.add(top);

  const bot = createBox(width + 0.06, frameT, barD, stoneMat);
  bot.position.set(0, -height * 0.5 + frameT * 0.35, 0);
  group.add(bot);

  for (const sx of [-1, 1]) {
    const jamb = createBox(frameT, height, barD, stoneMat);
    jamb.position.set(sx * (width * 0.5 - frameT * 0.35), 0, 0);
    group.add(jamb);
  }

  // Angled octagonal corner spandrels framing the central hollow aperture
  const cornerLen = Math.min(width, height) * 0.34;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const diag = createBox(cornerLen, 0.045, depth * 0.72, stoneMat);
      diag.position.set(
        sx * (width * 0.5 - cornerLen * 0.42),
        sy * (height * 0.5 - cornerLen * 0.42),
        0
      );
      diag.rotation.z = -sx * sy * (Math.PI * 0.25);
      group.add(diag);
    }
  }

  // Delicate carved inner lattice bars (冰裂纹 / 海棠花格)
  const barT = 0.024;
  const barZ = 0.045;
  if (style === 'begonia') {
    // Four-petal begonia diamond + vertical/horizontal crossbars
    const hBar = createBox(width - 0.10, barT, barZ, woodMat);
    group.add(hBar);
    const vBar = createBox(barT, height - 0.10, barZ, woodMat);
    group.add(vBar);

    // Inner diamond floral motif
    const rx = width * 0.28;
    const ry = height * 0.30;
    const segLen = Math.hypot(rx, ry);
    const ang = Math.atan2(ry, rx);
    const segs = [
      [rx * 0.5, ry * 0.5, -ang],
      [-rx * 0.5, ry * 0.5, ang],
      [-rx * 0.5, -ry * 0.5, -ang],
      [rx * 0.5, -ry * 0.5, ang],
    ];
    for (const [cx, cy, rz] of segs) {
      const petal = createBox(segLen, barT, barZ, woodMat);
      petal.position.set(cx, cy, 0);
      petal.rotation.z = rz;
      group.add(petal);
    }
  } else {
    // Classic octagonal ice-crackle / geometric garden grille
    const innerRingR = Math.min(width, height) * 0.27;
    for (let k = 0; k < 8; k++) {
      const a0 = (k / 8) * Math.PI * 2 + Math.PI / 8;
      const a1 = ((k + 1) / 8) * Math.PI * 2 + Math.PI / 8;
      const x0 = Math.cos(a0) * innerRingR * 1.18;
      const y0 = Math.sin(a0) * innerRingR;
      const x1 = Math.cos(a1) * innerRingR * 1.18;
      const y1 = Math.sin(a1) * innerRingR;
      const len = Math.hypot(x1 - x0, y1 - y0) + 0.015;
      const seg = createBox(len, barT, barZ, woodMat);
      seg.position.set((x0 + x1) * 0.5, (y0 + y1) * 0.5, 0);
      seg.rotation.z = Math.atan2(y1 - y0, x1 - x0);
      group.add(seg);
    }
    // Radial spoke struts connecting octagon to outer frame
    for (const ang of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
      const isHoriz = Math.abs(Math.cos(ang)) > 0.5;
      const span = isHoriz
        ? width * 0.5 - innerRingR * 1.15 - 0.04
        : height * 0.5 - innerRingR - 0.04;
      const rMid = (isHoriz ? innerRingR * 1.15 : innerRingR) + span * 0.5;
      const spoke = createBox(isHoriz ? span : barT, isHoriz ? barT : span, barZ, woodMat);
      spoke.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0);
      group.add(spoke);
    }
  }

  return group;
}

/**
 * Builds a pair of carved wooden Queti (雀替) brackets flanking a pillar below a beam.
 */
function buildQuetiBracket(sideDir, woodMat, accentMat) {
  const g = new THREE.Group();
  const upper = createBox(0.34, 0.075, 0.075, woodMat);
  upper.position.set(sideDir * 0.17, -0.038, 0);
  g.add(upper);

  const lower = createBox(0.22, 0.065, 0.062, accentMat);
  lower.position.set(sideDir * 0.11, -0.105, 0);
  g.add(lower);

  const scroll = createBox(0.11, 0.065, 0.055, woodMat);
  scroll.position.set(sideDir * 0.055, -0.165, 0);
  g.add(scroll);
  return g;
}

/**
 * Builds a traditional cylindrical timber column with octagonal stone base (柱础).
 */
function buildTimberColumn(height, radius, woodMat, stoneMat) {
  const g = new THREE.Group();

  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 1.38, radius * 1.58, 0.12, 8),
    stoneMat
  );
  plinth.position.y = 0.06;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  g.add(plinth);

  const shaftH = height - 0.12;
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.94, radius, shaftH, 10),
    woodMat
  );
  shaft.position.y = 0.12 + shaftH * 0.5;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  g.add(shaft);

  return g;
}

/**
 * Builds a half-rolled fine bamboo blind (卷起一半的细密竹帘) pivoted at y = 0
 * so the caller can sway it gently in the rainy breeze.
 */
function buildBambooBlind({ width, dropHeight = 0.52, bambooMat, cordMat }) {
  const pivot = new THREE.Group();
  pivot.name = 'BambooBlindPivot';
  pivot.rotation.order = 'YXZ';

  // Top mounting rod
  const topRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, width + 0.06, 8),
    cordMat
  );
  topRod.rotation.z = Math.PI * 0.5;
  pivot.add(topRod);

  // Fine horizontal bamboo slats (细密竹条)
  const slatCount = Math.max(8, Math.round(dropHeight / 0.036));
  const slatGeo = new THREE.CylinderGeometry(0.008, 0.008, width, 6);
  slatGeo.rotateZ(Math.PI * 0.5);
  const slatInst = new THREE.InstancedMesh(slatGeo, bambooMat, slatCount);
  slatInst.userData.noOutline = true;
  const dummy = new THREE.Object3D();
  for (let i = 0; i < slatCount; i++) {
    const y = -0.024 - (i / (slatCount - 1)) * (dropHeight - 0.06);
    dummy.position.set(0, y, 0);
    dummy.updateMatrix();
    slatInst.setMatrixAt(i, dummy.matrix);
  }
  slatInst.instanceMatrix.needsUpdate = true;
  pivot.add(slatInst);

  // Rolled-up bamboo scroll cylinder at the lower edge
  const roll = new THREE.Mesh(
    new THREE.CylinderGeometry(0.046, 0.046, width + 0.02, 12),
    bambooMat
  );
  roll.rotation.z = Math.PI * 0.5;
  roll.position.set(0, -dropHeight, 0.018);
  roll.castShadow = true;
  roll.receiveShadow = true;
  pivot.add(roll);

  // Twin vertical tie cords looping around the rolled bamboo bundle
  for (const sx of [-1, 1]) {
    const cx = sx * width * 0.34;
    const cord = createBox(0.018, dropHeight + 0.04, 0.024, cordMat);
    cord.position.set(cx, -dropHeight * 0.5, 0.015);
    pivot.add(cord);

    const loop = new THREE.Mesh(
      new THREE.TorusGeometry(0.052, 0.009, 6, 12),
      cordMat
    );
    loop.rotation.y = Math.PI * 0.5;
    loop.position.set(cx, -dropHeight, 0.018);
    loop.userData.noOutline = true;
    pivot.add(loop);
  }

  return pivot;
}

/**
 * Builds a small timber rain awning with diagonal knee braces & curved blue-tile shed roof
 * for the East Wing street-facing tea shop sales windows.
 */
function buildShopAwning({ width, depth, dropY = 0.34, roofMat, trimMat, woodMat, darkWoodMat }) {
  const g = new THREE.Group();
  g.name = 'ShopAwning';

  const segU = 10;
  const segV = 5;
  const evalAwning = (u, v) => {
    const x = u * (width * 0.5);
    const z = v * depth;
    const curve = 0.32 * v + 0.68 * (1 - Math.pow(1 - v, 1.55));
    const y = -dropY * curve;
    return [x, y, z];
  };

  const topGeo = createParametricSurfaceGeometry(segU, segV, evalAwning, {
    expectedUpY: 1,
    uvScaleU: Math.max(1.5, width / 1.2),
    uvScaleV: Math.max(0.8, depth / 1.0),
  });
  const topMesh = new THREE.Mesh(topGeo, roofMat);
  topMesh.castShadow = true;
  topMesh.receiveShadow = true;
  g.add(topMesh);

  const botGeo = createParametricSurfaceGeometry(
    segU,
    segV,
    (u, v) => {
      const p = evalAwning(u, v);
      return [p[0], p[1] - 0.048, p[2]];
    },
    { expectedUpY: -1 }
  );
  const botMesh = new THREE.Mesh(botGeo, darkWoodMat);
  g.add(botMesh);

  // Miniature 3D cylindrical tile ribs on awning
  const ribGeos = [];
  const ribCount = Math.max(5, Math.round(width / 0.24));
  for (let i = 1; i < ribCount; i++) {
    const u = (i / ribCount) * 2 - 1;
    const pts = [];
    for (let k = 0; k <= 5; k++) {
      const p = evalAwning(u, k / 5);
      pts.push([p[0], p[1] + 0.005, p[2]]);
    }
    ribGeos.push(createArchedRibGeometry(pts, { halfWidth: 0.028, height: 0.032, profileSteps: 3 }));
  }
  const ribsMesh = new THREE.Mesh(mergeBufferGeometries(ribGeos), trimMat);
  ribsMesh.userData.noOutline = true;
  g.add(ribsMesh);

  // Front fascia board & wall ledger beam
  const ledger = createBox(width + 0.06, 0.075, 0.07, darkWoodMat);
  ledger.position.set(0, -0.02, 0.02);
  g.add(ledger);

  const frontFascia = createBox(width + 0.04, 0.065, 0.055, woodMat);
  frontFascia.position.set(0, -dropY - 0.025, depth);
  g.add(frontFascia);

  // Diagonal wooden knee braces (斜撑)
  const braceXs = width > 2.8 ? [-width * 0.42, 0, width * 0.42] : [-width * 0.38, width * 0.38];
  for (const bx of braceXs) {
    const horiz = createBox(0.06, 0.06, depth * 0.88, woodMat);
    horiz.position.set(bx, -dropY - 0.04, depth * 0.44);
    g.add(horiz);

    const strutLen = Math.hypot(depth * 0.72, 0.48);
    const strut = createBox(0.055, 0.055, strutLen, darkWoodMat);
    strut.position.set(bx, -dropY - 0.27, depth * 0.36);
    strut.rotation.x = Math.atan2(0.48, depth * 0.72);
    g.add(strut);
  }

  return g;
}

/**
 * Builds a low sculpted cluster of 3D stylized damp moss tufts along masonry wall bases.
 */
function buildMossTuftCluster(seed, count, spreadX, spreadZ, mossMats) {
  const group = new THREE.Group();
  group.name = 'MossCluster';
  group.userData.noOutline = true;

  let s = seed >>> 0;
  const rng = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const geo = new THREE.DodecahedronGeometry(0.11, 0);
  for (let i = 0; i < count; i++) {
    const mat = mossMats[i % mossMats.length];
    const tuft = new THREE.Mesh(geo, mat);
    const sx = 0.75 + rng() * 0.95;
    const sy = 0.32 + rng() * 0.38;
    const sz = 0.65 + rng() * 0.85;
    tuft.scale.set(sx, sy, sz);
    tuft.position.set(
      (rng() - 0.5) * spreadX,
      0.03 + sy * 0.045,
      (rng() - 0.5) * spreadZ
    );
    tuft.rotation.set(rng() * 0.3, rng() * Math.PI * 2, rng() * 0.3);
    tuft.castShadow = false;
    tuft.receiveShadow = true;
    tuft.userData.noOutline = true;
    group.add(tuft);
  }
  return group;
}

/**
 * Builds tiled blue-clay wall coping cap (青瓦压顶) along a straight garden wall segment.
 */
function buildWallCoping(length, wallThickness, roofMat, ridgeMat) {
  const g = new THREE.Group();
  const capW = wallThickness + 0.22;

  const baseTrim = createBox(length + 0.08, 0.055, wallThickness + 0.09, ridgeMat);
  baseTrim.position.y = 0.028;
  g.add(baseTrim);

  // Two gentle pitched tile eaves forming the wall coping
  const slopeW = capW * 0.54;
  for (const sz of [-1, 1]) {
    const slope = createBox(length + 0.10, 0.055, slopeW, roofMat, { uvScale: 0.9 });
    slope.position.set(0, 0.088, sz * (capW * 0.24));
    slope.rotation.x = sz * 0.34;
    g.add(slope);
  }

  // Mini coping ridge crest
  const crest = createBox(length + 0.12, 0.068, 0.095, ridgeMat);
  crest.position.y = 0.145;
  g.add(crest);

  return g;
}

// ---------------------------------------------------------------------------
// Main Exported Architecture Factory
// ---------------------------------------------------------------------------

export function createArchitecture({ textures = {} } = {}) {
  const group = new THREE.Group();
  group.name = 'ArchitectureRoot';

  // ---- Shared Cel-Shaded Material Palette (strictly via toonPipeline) ----
  const materials = {
    roofDeck: createToonMaterial({
      color: 0xffffff,
      map: textures.roofTile || null,
      gradientSteps: 4,
      shadeColor: PALETTE.roofDeep,
      shadeStrength: 0.72,
      wetness: 0.85,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.22,
    }),
    roofRibs: createToonMaterial({
      color: PALETTE.roofMain,
      gradientSteps: 3,
      shadeColor: PALETTE.roofDeep,
      shadeStrength: 0.75,
      wetness: 0.88,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.18,
    }),
    roofRidge: createToonMaterial({
      color: PALETTE.roofMid,
      gradientSteps: 3,
      shadeColor: PALETTE.roofDeep,
      shadeStrength: 0.76,
      wetness: 0.78,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.28,
    }),
    roofTrim: createToonMaterial({
      color: PALETTE.roofHighlight,
      gradientSteps: 3,
      shadeColor: PALETTE.roofMid,
      shadeStrength: 0.65,
      wetness: 0.82,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.24,
    }),
    roofSoffit: createToonMaterial({
      color: PALETTE.darkWood,
      gradientSteps: 3,
      shadeColor: PALETTE.warmShade,
      shadeStrength: 0.70,
      wetness: 0.12,
      wetSpecColor: PALETTE.wetSpecWarm,
      roughness: 0.75,
    }),
    roofFascia: createToonMaterial({
      color: PALETTE.roofDeep,
      gradientSteps: 3,
      shadeColor: PALETTE.outlineInk,
      shadeStrength: 0.72,
      wetness: 0.65,
      wetSpecColor: PALETTE.wetSpecCool,
      side: THREE.DoubleSide,
    }),
    plaster: createToonMaterial({
      color: 0xffffff,
      map: textures.plasterWall || null,
      gradientSteps: 3,
      shadeColor: PALETTE.coolShade,
      shadeStrength: 0.64,
      wetness: 0.34,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.62,
    }),
    greyBrick: createToonMaterial({
      color: 0xffffff,
      map: textures.greyBrick || null,
      gradientSteps: 3,
      shadeColor: PALETTE.coolShade,
      shadeStrength: 0.68,
      wetness: 0.45,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.56,
    }),
    wetStone: createToonMaterial({
      color: PALETTE.wetStone,
      map: textures.stonePaving || null,
      gradientSteps: 3,
      shadeColor: PALETTE.coolShade,
      shadeStrength: 0.66,
      wetness: 0.62,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.38,
    }),
    warmWood: createToonMaterial({
      color: 0xffffff,
      map: textures.warmWood || null,
      gradientSteps: 3,
      shadeColor: PALETTE.warmShade,
      shadeStrength: 0.60,
      wetness: 0.24,
      wetSpecColor: PALETTE.wetSpecWarm,
      roughness: 0.52,
    }),
    warmWoodFloor: createToonMaterial({
      color: PALETTE.lightWood,
      map: textures.warmWood || null,
      gradientSteps: 3,
      shadeColor: PALETTE.warmShade,
      shadeStrength: 0.52,
      wetness: 0.28,
      wetSpecColor: PALETTE.wetSpecWarm,
      roughness: 0.44,
    }),
    darkWood: createToonMaterial({
      color: PALETTE.darkWood,
      gradientSteps: 3,
      shadeColor: PALETTE.warmShade,
      shadeStrength: 0.72,
      wetness: 0.36,
      wetSpecColor: PALETTE.wetSpecWarm,
      roughness: 0.55,
    }),
    lacquerRed: createToonMaterial({
      color: 0x7a2b22,
      gradientSteps: 3,
      shadeColor: PALETTE.warmShade,
      shadeStrength: 0.68,
      wetness: 0.52,
      wetSpecColor: PALETTE.wetSpecWarm,
      roughness: 0.32,
    }),
    copper: createToonMaterial({
      color: PALETTE.copperTrim,
      gradientSteps: 3,
      shadeColor: PALETTE.warmShade,
      shadeStrength: 0.55,
      wetness: 0.74,
      wetSpecColor: PALETTE.wetSpecWarm,
      roughness: 0.22,
    }),
    goldTrim: createToonMaterial({
      color: PALETTE.warmGold,
      emissive: PALETTE.warmGold,
      emissiveIntensity: 0.24,
      gradientSteps: 3,
      shadeColor: PALETTE.warmShade,
      shadeStrength: 0.45,
      wetness: 0.68,
      wetSpecColor: PALETTE.wetSpecWarm,
    }),
    plaqueFace: createToonMaterial({
      color: 0xffffff,
      map: textures.plaqueTingYu || null,
      emissive: 0xffc66e,
      emissiveMap: textures.plaqueTingYu || null,
      emissiveIntensity: 0.75,
      gradientSteps: 3,
      shadeColor: PALETTE.warmShade,
      shadeStrength: 0.35,
      wetness: 0.48,
      wetSpecColor: PALETTE.wetSpecWarm,
    }),
    bamboo: createToonMaterial({
      color: 0x9b804e,
      gradientSteps: 3,
      shadeColor: PALETTE.warmShade,
      shadeStrength: 0.60,
      wetness: 0.28,
      wetSpecColor: PALETTE.wetSpecWarm,
      roughness: 0.58,
    }),
    windowGlass: createToonMaterial({
      color: 0x9fd8f0,
      emissive: PALETTE.warmAmber,
      emissiveIntensity: 0.08,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      side: THREE.DoubleSide,
      wetness: 0.85,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.12,
    }),
    mossDark: createToonMaterial({
      color: PALETTE.pineNeedle,
      gradientSteps: 3,
      shadeColor: PALETTE.foliageShade,
      shadeStrength: 0.70,
      wetness: 0.42,
      wetSpecColor: PALETTE.wetSpecCool,
    }),
    mossLight: createToonMaterial({
      color: PALETTE.bambooGreen,
      gradientSteps: 3,
      shadeColor: PALETTE.foliageShade,
      shadeStrength: 0.66,
      wetness: 0.38,
      wetSpecColor: PALETTE.wetSpecCool,
    }),
  };

  // Animated rainwater sliding streak materials (updated every frame)
  const rainStreakMaterials = [];
  const createTrackedRainStreakMat = (opts = {}) => {
    const m = createRainStreakMaterial(opts);
    rainStreakMaterials.push(m);
    return m;
  };

  const windowRainMat = createTrackedRainStreakMat({
    color: 0xc2ecff,
    opacity: 0.42,
    speed: 0.78,
  });
  const eaveRainMat = createTrackedRainStreakMat({
    color: 0xaadfff,
    opacity: 0.36,
    speed: 1.05,
  });

  // Animated bamboo blinds list
  const bambooBlinds = [];

  // =========================================================================
  // 1. NORTH MAIN HALL — “听雨茶寮” (ZONES.mainHall)
  //    x ∈ [-6.4, 1.6], z ∈ [-6.8, -1.6], floorY = 0.36, eaveY = 3.18, ridgeY = 5.15
  // =========================================================================
  const mh = ZONES.mainHall;
  const mainHallGroup = new THREE.Group();
  mainHallGroup.name = 'MainHall_TingYuChaLiao';

  // 1a. Plinth & Warm Amber Timber Floor
  const mhPlinth = createBox(mh.width + 0.08, 0.32, mh.depth + 0.08, materials.greyBrick, {
    name: 'MainHall_Plinth',
    uvScale: 1.5,
  });
  mhPlinth.position.set(mh.centerX, 0.16, mh.centerZ);
  mainHallGroup.add(mhPlinth);

  const mhFloor = createBox(mh.width - 0.04, 0.08, mh.depth - 0.04, materials.warmWoodFloor, {
    name: 'MainHall_Floor',
    uvScale: 1.6,
  });
  mhFloor.position.set(mh.centerX, mh.floorY - 0.04, mh.centerZ);
  mainHallGroup.add(mhFloor);

  // Courtyard-facing stone entrance steps at the open middle bay
  const stepLower = createBox(3.15, 0.11, 0.44, materials.wetStone, {
    name: 'MainHall_StepLower',
    uvScale: 1.2,
  });
  stepLower.position.set(mh.centerX, ELEVATIONS.courtyard + 0.055, mh.maxZ + 0.22);
  mainHallGroup.add(stepLower);

  const stepUpper = createBox(3.05, 0.11, 0.24, materials.wetStone, {
    name: 'MainHall_StepUpper',
    uvScale: 1.2,
  });
  stepUpper.position.set(mh.centerX, ELEVATIONS.courtyard + 0.165, mh.maxZ + 0.11);
  mainHallGroup.add(stepUpper);

  // 1b. North Back Wall (z = -6.70) — brick dado + damp white plaster + interior wainscot
  const mhBackDado = createBox(mh.width - 0.12, 0.82, 0.22, materials.greyBrick, {
    name: 'MainHall_BackDado',
    uvScale: 1.4,
  });
  mhBackDado.position.set(mh.centerX, mh.floorY + 0.41, mh.minZ + 0.11);
  mainHallGroup.add(mhBackDado);

  const mhBackPlaster = createBox(mh.width - 0.12, 2.04, 0.20, materials.plaster, {
    name: 'MainHall_BackPlaster',
    uvScale: 2.2,
    clampV: true,
  });
  mhBackPlaster.position.set(mh.centerX, mh.floorY + 0.82 + 1.02, mh.minZ + 0.11);
  mainHallGroup.add(mhBackPlaster);

  // Warm interior wood paneling band along the rear interior wall to bounce warm tea-room light
  const mhBackWoodTrim = createBox(mh.width - 0.36, 0.78, 0.05, materials.warmWood, {
    name: 'MainHall_InteriorBackPanel',
    uvScale: 1.5,
  });
  mhBackWoodTrim.position.set(mh.centerX, mh.floorY + 0.39, mh.minZ + 0.235);
  mainHallGroup.add(mhBackWoodTrim);

  // 1c. West Wall (x = -6.30) + Iconic Three-Tier Jiangnan Matou Wall (马头墙, maxY = 5.35)
  const matouGroup = new THREE.Group();
  matouGroup.name = 'MainHall_MatouWall';
  const matouX = mh.minX - 0.04;
  const matouT = 0.26;

  // Continuous grey brick wall footing from street level up to y = 0.72
  const matouBrickBase = createBox(matouT + 0.04, 0.72, mh.depth + 0.46, materials.greyBrick, {
    name: 'Matou_BrickBase',
    uvScale: 1.4,
  });
  matouBrickBase.position.set(matouX, 0.36, mh.centerZ);
  matouGroup.add(matouBrickBase);

  // Three stepped plaster tiers symmetrical around centerZ = -4.2
  const matouTiers = [
    // [name, zMin, zMax, plasterTopY]
    ['CenterTier', -5.18, -3.22, mh.matouWallMaxY - 0.16], // coping crest hits 5.35
    ['NorthMidTier', -6.12, -5.16, 4.54],
    ['SouthMidTier', -3.24, -2.28, 4.54],
    ['NorthOuterTier', -6.96, -6.10, 3.84],
    ['SouthOuterTier', -2.30, -1.44, 3.84],
  ];

  for (const [tierName, zMin, zMax, topY] of matouTiers) {
    const tDepth = zMax - zMin;
    const tCenterZ = (zMin + zMax) * 0.5;
    const tH = topY - 0.72;

    const wallSeg = createBox(matouT, tH, tDepth, materials.plaster, {
      name: `Matou_${tierName}`,
      uvScale: 2.0,
      clampV: true,
    });
    wallSeg.position.set(matouX, 0.72 + tH * 0.5, tCenterZ);
    matouGroup.add(wallSeg);

    // Protruding glazed blue tile coping cap (青瓦压顶) + upturned wing tips
    const coping = buildWallCoping(tDepth + 0.06, matouT + 0.06, materials.roofDeck, materials.roofRidge);
    coping.rotation.y = Math.PI * 0.5;
    coping.position.set(matouX, topY - 0.01, tCenterZ);
    matouGroup.add(coping);

    // Subtle upturned end horns at each stepped tier shoulder
    for (const sz of [-1, 1]) {
      const shoulderZ = sz > 0 ? zMax : zMin;
      const tip = createBox(0.10, 0.11, 0.14, materials.roofTrim);
      tip.position.set(matouX, topY + 0.16, shoulderZ + sz * 0.04);
      tip.rotation.x = sz * 0.48;
      matouGroup.add(tip);
    }
  }

  // Damp moss tufts hugging the west Matou wall base
  const matouMoss = buildMossTuftCluster(101, 12, 0.24, 5.2, [
    materials.mossDark,
    materials.mossLight,
  ]);
  matouMoss.position.set(matouX - 0.16, 0.0, mh.centerZ);
  matouGroup.add(matouMoss);
  mainHallGroup.add(matouGroup);

  // 1d. Main Hall Open 3-Bay South Facade (z = -1.66) — Wide-Open Transparency!
  const southFacadeZ = mh.maxZ - 0.06;
  const colXs = [-6.22, -3.95, -0.85, 1.46];
  const colHeight = mh.eaveY - mh.floorY; // 2.82m

  // Front & rear timber columns
  for (let i = 0; i < colXs.length; i++) {
    const cx = colXs[i];
    const frontCol = buildTimberColumn(colHeight, 0.092, materials.darkWood, materials.wetStone);
    frontCol.name = `MainHall_FrontCol_${i}`;
    frontCol.position.set(cx, mh.floorY, southFacadeZ);
    mainHallGroup.add(frontCol);

    // Carved Queti brackets under top lintel
    if (i < colXs.length - 1) {
      const qR = buildQuetiBracket(1, materials.warmWood, materials.darkWood);
      qR.position.set(cx + 0.08, mh.eaveY - 0.36, southFacadeZ);
      mainHallGroup.add(qR);
    }
    if (i > 0) {
      const qL = buildQuetiBracket(-1, materials.warmWood, materials.darkWood);
      qL.position.set(cx - 0.08, mh.eaveY - 0.36, southFacadeZ);
      mainHallGroup.add(qL);
    }

    // Matching rear timber columns along north wall
    const backCol = buildTimberColumn(colHeight, 0.088, materials.darkWood, materials.wetStone);
    backCol.name = `MainHall_BackCol_${i}`;
    backCol.position.set(cx, mh.floorY, mh.minZ + 0.26);
    mainHallGroup.add(backCol);

    // Overhead exposed tie beam (横梁) spanning front-to-back inside main hall
    const crossBeam = createBox(0.14, 0.18, mh.depth - 0.42, materials.darkWood);
    crossBeam.position.set(cx, mh.eaveY - 0.16, mh.centerZ);
    mainHallGroup.add(crossBeam);
  }

  // Front upper eave beam (大额枋) & lower transom beam (由额垫板)
  const frontEaveBeam = createBox(mh.width - 0.26, 0.16, 0.16, materials.darkWood, {
    name: 'MainHall_FrontEaveBeam',
  });
  frontEaveBeam.position.set(mh.centerX, mh.eaveY - 0.09, southFacadeZ);
  mainHallGroup.add(frontEaveBeam);

  const frontTransomBeam = createBox(mh.width - 0.26, 0.09, 0.12, materials.warmWood, {
    name: 'MainHall_FrontTransomBeam',
  });
  frontTransomBeam.position.set(mh.centerX, mh.eaveY - 0.40, southFacadeZ);
  mainHallGroup.add(frontTransomBeam);

  // Delicate upper transom fretwork bars between eave beam and transom beam
  for (let b = 0; b < 3; b++) {
    const x0 = colXs[b] + 0.11;
    const x1 = colXs[b + 1] - 0.11;
    const span = x1 - x0;
    const bars = Math.max(5, Math.round(span / 0.26));
    for (let k = 1; k < bars; k++) {
      const bx = lerp(x0, x1, k / bars);
      const mullion = createBox(0.026, 0.21, 0.045, materials.warmWood);
      mullion.position.set(bx, mh.eaveY - 0.25, southFacadeZ);
      mainHallGroup.add(mullion);
    }
  }

  // Middle Bay (x ∈ [-3.95, -0.85]): 100% open doorway — NO door panels blocking sightline!
  // Low wooden doorway sill threshold
  const doorwaySill = createBox(2.96, 0.045, 0.16, materials.darkWood);
  doorwaySill.position.set(mh.centerX, mh.floorY + 0.022, southFacadeZ);
  mainHallGroup.add(doorwaySill);

  // West Bay & East Bay: low brick/wood dado + wide open hollow wooden lattice windows
  const sideBays = [
    { name: 'WestBay', x0: colXs[0] + 0.09, x1: colXs[1] - 0.09 },
    { name: 'EastBay', x0: colXs[2] + 0.09, x1: colXs[3] - 0.09 },
  ];
  for (const bay of sideBays) {
    const bw = bay.x1 - bay.x0;
    const bcx = (bay.x0 + bay.x1) * 0.5;
    const dadoH = 0.52;

    const dadoBrick = createBox(bw, dadoH * 0.55, 0.16, materials.greyBrick, { uvScale: 1.2 });
    dadoBrick.position.set(bcx, mh.floorY + dadoH * 0.275, southFacadeZ);
    mainHallGroup.add(dadoBrick);

    const dadoWood = createBox(bw, dadoH * 0.45, 0.17, materials.warmWood, { uvScale: 1.2 });
    dadoWood.position.set(bcx, mh.floorY + dadoH * 0.775, southFacadeZ);
    mainHallGroup.add(dadoWood);

    const sill = createBox(bw + 0.04, 0.05, 0.22, materials.darkWood);
    sill.position.set(bcx, mh.floorY + dadoH + 0.025, southFacadeZ);
    mainHallGroup.add(sill);

    const winBottomY = mh.floorY + dadoH + 0.05;
    const winTopY = mh.eaveY - 0.45;
    const winH = winTopY - winBottomY;

    const latticeWin = buildOpenLatticeWindow({
      width: bw - 0.02,
      height: winH,
      thickness: 0.075,
      woodMat: materials.darkWood,
      accentWoodMat: materials.warmWood,
      glassMat: materials.windowGlass,
      rainStreakMat: windowRainMat,
      rainStreakOffsetZ: 0.048,
    });
    latticeWin.name = `MainHall_${bay.name}_Window`;
    latticeWin.position.set(bcx, winBottomY + winH * 0.5, southFacadeZ);
    mainHallGroup.add(latticeWin);
  }

  // 1e. “听雨茶寮” Illuminated Gilded Plaque at ANCHORS.plaqueTingYu (-2.4, 3.12, -1.35)
  const plaqueGroup = new THREE.Group();
  plaqueGroup.name = 'Plaque_TingYuChaLiao';
  plaqueGroup.position.set(
    ANCHORS.plaqueTingYu.x,
    ANCHORS.plaqueTingYu.y,
    ANCHORS.plaqueTingYu.z
  );
  plaqueGroup.rotation.x = 0.13; // Gently angled down toward courtyard viewer

  const pW = 1.82;
  const pH = 0.50;
  const pD = 0.08;

  const plaqueBody = createBox(pW, pH, pD, materials.darkWood, {
    name: 'Plaque_BackBoard',
  });
  plaqueGroup.add(plaqueBody);

  // Carved gilded perimeter moulding
  const trimT = 0.045;
  const topTrim = createBox(pW + 0.06, trimT, pD + 0.03, materials.goldTrim);
  topTrim.position.set(0, pH * 0.5, 0.01);
  plaqueGroup.add(topTrim);

  const botTrim = createBox(pW + 0.06, trimT, pD + 0.03, materials.goldTrim);
  botTrim.position.set(0, -pH * 0.5, 0.01);
  plaqueGroup.add(botTrim);

  for (const sx of [-1, 1]) {
    const sideTrim = createBox(trimT, pH + 0.04, pD + 0.03, materials.goldTrim);
    sideTrim.position.set(sx * (pW * 0.5), 0, 0.01);
    plaqueGroup.add(sideTrim);
  }

  // Glowing front calligraphy face (textures.plaqueTingYu)
  const plaqueFaceMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(pW - 0.08, pH - 0.08),
    materials.plaqueFace
  );
  plaqueFaceMesh.name = 'Plaque_CalligraphyFace';
  plaqueFaceMesh.position.z = pD * 0.5 + 0.008;
  plaqueFaceMesh.userData.noOutline = true;
  plaqueGroup.add(plaqueFaceMesh);

  // Mounting struts tying plaque back to the main hall lintel beam
  for (const sx of [-1, 1]) {
    const strut = createBox(0.05, 0.05, 0.22, materials.darkWood);
    strut.position.set(sx * 0.62, 0.04, -0.14);
    plaqueGroup.add(strut);
  }
  mainHallGroup.add(plaqueGroup);

  // 1f. Main Hall Curved Flying-Eave Blue-Tile Roof (ridgeY = 5.15, eaveY = 3.18)
  const mainHallRoof = buildChineseRoof({
    name: 'MainHall_Roof',
    ridgeHalfXNeg: 3.74, // west ridge end nestled cleanly against Matou wall
    ridgeHalfXPos: 3.70, // east ridge end around x = 1.30
    eaveHalfXNeg: 3.92,  // west eave edge at x = -6.32 (flush inside Matou wall)
    eaveHalfXPos: 4.72,  // east hip sweeps cleanly into East Wing roof attic at x = 2.32
    eaveHalfZPos: 3.22,  // south eave at z = -0.98 (aligns with EAVE_DRIP_POINTS z = -1.05)
    eaveHalfZNeg: 2.92,  // north eave at z = -7.12 (stays well inside base north boundary)
    eaveY: mh.eaveY,
    ridgeY: mh.ridgeY,
    uplift: 0.38,
    cornerFlare: 0.26,
    deckThickness: 0.09,
    tileSpacing: 0.25,
    rafterSpacing: 0.44,
    includeDougong: true,
    dougongCountX: 6,
    materials,
  });
  mainHallRoof.position.set(mh.centerX, 0, mh.centerZ);
  mainHallGroup.add(mainHallRoof);

  // Animated rain streak drip curtain hanging along Main Hall south eave edge
  const mhEaveRain = new THREE.Mesh(
    new THREE.PlaneGeometry(7.9, 0.46),
    eaveRainMat
  );
  mhEaveRain.name = 'MainHall_EaveRainStreaks';
  mhEaveRain.position.set(-2.25, mh.eaveY - 0.24, mh.maxZ + 0.62);
  mhEaveRain.userData.noOutline = true;
  mhEaveRain.renderOrder = 2;
  mainHallGroup.add(mhEaveRain);

  group.add(mainHallGroup);

  // =========================================================================
  // 2. EAST WING TEA SHOP — 东厢房临街茶铺 (ZONES.eastWing)
  //    x ∈ [1.2, 4.8], z ∈ [-5.8, 3.0], floorY = 0.36, eaveY = 2.96, ridgeY = 4.65
  // =========================================================================
  const ew = ZONES.eastWing;
  const eastWingGroup = new THREE.Group();
  eastWingGroup.name = 'EastWing_TeaShop';

  // 2a. Plinth & Warm Wood Floor
  const ewPlinth = createBox(ew.width + 0.08, 0.32, ew.depth + 0.08, materials.greyBrick, {
    name: 'EastWing_Plinth',
    uvScale: 1.5,
  });
  ewPlinth.position.set(ew.centerX, 0.16, ew.centerZ);
  eastWingGroup.add(ewPlinth);

  const ewFloor = createBox(ew.width - 0.04, 0.08, ew.depth - 0.04, materials.warmWoodFloor, {
    name: 'EastWing_Floor',
    uvScale: 1.6,
  });
  ewFloor.position.set(ew.centerX, ew.floorY - 0.04, ew.centerZ);
  eastWingGroup.add(ewFloor);

  // Courtyard stone step along East Wing south-west open bay
  const ewCourtyardStep = createBox(0.38, 0.12, 2.05, materials.wetStone, {
    name: 'EastWing_CourtyardStep',
    uvScale: 1.1,
  });
  ewCourtyardStep.position.set(ew.minX - 0.19, ELEVATIONS.courtyard + 0.06, 1.82);
  eastWingGroup.add(ewCourtyardStep);

  // 2b. North Back Wall (z = -5.70)
  const ewNorthDado = createBox(ew.width - 0.10, 0.84, 0.22, materials.greyBrick, {
    uvScale: 1.4,
  });
  ewNorthDado.position.set(ew.centerX, ew.floorY + 0.42, ew.minZ + 0.11);
  eastWingGroup.add(ewNorthDado);

  const ewNorthPlaster = createBox(ew.width - 0.10, 1.80, 0.20, materials.plaster, {
    uvScale: 2.0,
    clampV: true,
  });
  ewNorthPlaster.position.set(ew.centerX, ew.floorY + 0.84 + 0.90, ew.minZ + 0.11);
  eastWingGroup.add(ewNorthPlaster);

  // 2c. Timber Colonade Structure along West (x = 1.28) and East (x = 4.72)
  const ewColH = ew.eaveY - ew.floorY; // 2.60m
  const ewWestX = ew.minX + 0.08;
  const ewEastX = ew.maxX - 0.08;
  const ewColZs = [-5.66, -1.66, 0.72, 2.90];

  for (let i = 0; i < ewColZs.length; i++) {
    const cz = ewColZs[i];

    // West courtyard-facing columns (skip duplicate at main hall corner -5.66 only if inside)
    if (cz >= -1.7) {
      const wCol = buildTimberColumn(ewColH, 0.088, materials.darkWood, materials.wetStone);
      wCol.name = `EastWing_WestCol_${i}`;
      wCol.position.set(ewWestX, ew.floorY, cz);
      eastWingGroup.add(wCol);
    }

    // East alley-facing columns
    const eCol = buildTimberColumn(ewColH, 0.088, materials.darkWood, materials.wetStone);
    eCol.name = `EastWing_EastCol_${i}`;
    eCol.position.set(ewEastX, ew.floorY, cz);
    eastWingGroup.add(eCol);

    // Overhead cross tie-beam connecting west & east columns
    const tieBeam = createBox(ew.width - 0.18, 0.16, 0.13, materials.darkWood);
    tieBeam.position.set(ew.centerX, ew.eaveY - 0.14, cz);
    eastWingGroup.add(tieBeam);
  }

  // Longitudinal eave beams along West & East colonnades
  const ewWestBeam = createBox(0.14, 0.15, 4.72, materials.darkWood);
  ewWestBeam.position.set(ewWestX, ew.eaveY - 0.08, 0.62);
  eastWingGroup.add(ewWestBeam);

  const ewWestTransom = createBox(0.10, 0.08, 4.58, materials.warmWood);
  ewWestTransom.position.set(ewWestX, ew.eaveY - 0.36, 0.62);
  eastWingGroup.add(ewWestTransom);

  // Upper transom lattice bars along West courtyard colonnade
  const ewTransomBars = 16;
  for (let k = 1; k < ewTransomBars; k++) {
    const bz = lerp(-1.55, 2.80, k / ewTransomBars);
    if (Math.abs(bz - 0.72) < 0.16) continue;
    const bar = createBox(0.04, 0.19, 0.026, materials.warmWood);
    bar.position.set(ewWestX, ew.eaveY - 0.22, bz);
    eastWingGroup.add(bar);
  }

  // Queti brackets along West colonnade bays
  for (const [zPos, dir] of [
    [-1.56, 1],
    [0.62, -1],
    [0.82, 1],
    [2.80, -1],
  ]) {
    const q = buildQuetiBracket(dir, materials.warmWood, materials.darkWood);
    q.rotation.y = Math.PI * 0.5;
    q.position.set(ewWestX, ew.eaveY - 0.32, zPos);
    eastWingGroup.add(q);
  }

  // 2d. Courtyard-Facing Sliding Wooden Lattice Door (可周期缓慢推拉的木格门, 0.42m travel)
  const trackX = ewWestX + 0.03;
  const trackTop = createBox(0.11, 0.055, 2.38, materials.darkWood);
  trackTop.position.set(trackX, ew.eaveY - 0.41, -0.45);
  eastWingGroup.add(trackTop);

  const trackBot = createBox(0.11, 0.04, 2.38, materials.darkWood);
  trackBot.position.set(trackX, ew.floorY + 0.02, -0.45);
  eastWingGroup.add(trackBot);

  // Fixed slender lattice sidelight panel on the north side of the bay (z ∈ [-1.56, -0.74])
  const fixedPanelH = ew.eaveY - 0.44 - (ew.floorY + 0.04); // 2.12m
  const fixedPanel = buildOpenLatticeWindow({
    width: 0.80,
    height: fixedPanelH,
    thickness: 0.052,
    woodMat: materials.darkWood,
    accentWoodMat: materials.warmWood,
    glassMat: materials.windowGlass,
    rainStreakMat: windowRainMat,
    rainStreakOffsetZ: 0.038,
  });
  fixedPanel.name = 'EastWing_FixedLatticePanel';
  fixedPanel.rotation.y = -Math.PI * 0.5; // Face west (-X) toward courtyard
  fixedPanel.position.set(trackX - 0.02, ew.floorY + 0.04 + fixedPanelH * 0.5, -1.16);
  eastWingGroup.add(fixedPanel);

  // Movable Sliding Wooden Lattice Door (baseZ = -0.22, slides +0.42m along +Z smoothly)
  const slidingDoorBaseZ = -0.22;
  const slidingDoorGroup = new THREE.Group();
  slidingDoorGroup.name = 'EastWing_SlidingLatticeDoor';
  slidingDoorGroup.position.set(trackX + 0.03, ew.floorY + 0.04 + fixedPanelH * 0.5, slidingDoorBaseZ);

  // Door leaf built with lower wooden kick-panel + upper airy lattice glass
  const doorW = 1.06;
  const kickH = 0.52;
  const upperH = fixedPanelH - kickH;

  const doorKick = createBox(0.055, kickH, doorW, materials.warmWood, { uvScale: 1.0 });
  doorKick.position.set(0, -fixedPanelH * 0.5 + kickH * 0.5, 0);
  slidingDoorGroup.add(doorKick);

  const doorUpper = buildOpenLatticeWindow({
    width: doorW,
    height: upperH,
    thickness: 0.055,
    woodMat: materials.darkWood,
    accentWoodMat: materials.warmWood,
    glassMat: materials.windowGlass,
    rainStreakMat: windowRainMat,
    rainStreakOffsetZ: 0.038,
  });
  doorUpper.rotation.y = -Math.PI * 0.5;
  doorUpper.position.set(0, -fixedPanelH * 0.5 + kickH + upperH * 0.5, 0);
  slidingDoorGroup.add(doorUpper);

  // Copper recessed pull handle on both faces of the sliding door
  const doorHandle = createBox(0.085, 0.24, 0.045, materials.copper);
  doorHandle.position.set(0, -0.06, doorW * 0.5 - 0.11);
  slidingDoorGroup.add(doorHandle);

  eastWingGroup.add(slidingDoorGroup);

  // 2e. South Street-Facing Open Sales Window, Counter, Awning & Half-Rolled Bamboo Blind (z = 2.90)
  const southShopZ = ew.maxZ - 0.08;
  const southSpan = ewEastX - ewWestX - 0.16; // 3.28m

  // Low brick base + warm wood counter skirt (keeps upper y ∈ [1.08, 2.58] wide open!)
  const southBrickBase = createBox(southSpan, 0.48, 0.20, materials.greyBrick, { uvScale: 1.3 });
  southBrickBase.position.set(ew.centerX, 0.24, southShopZ);
  eastWingGroup.add(southBrickBase);

  const southWoodSkirt = createBox(southSpan, 0.56, 0.18, materials.warmWood, { uvScale: 1.3 });
  southWoodSkirt.position.set(ew.centerX, 0.48 + 0.28, southShopZ);
  eastWingGroup.add(southWoodSkirt);

  const southCounterTop = createBox(southSpan + 0.08, 0.075, 0.38, materials.darkWood, {
    name: 'EastWing_SouthCounter',
  });
  southCounterTop.position.set(ew.centerX, 1.075, southShopZ + 0.07);
  eastWingGroup.add(southCounterTop);

  // South eave header beam & brackets
  const southHeader = createBox(ew.width - 0.10, 0.16, 0.16, materials.darkWood);
  southHeader.position.set(ew.centerX, ew.eaveY - 0.08, southShopZ);
  eastWingGroup.add(southHeader);

  const southLintel = createBox(southSpan, 0.09, 0.12, materials.warmWood);
  southLintel.position.set(ew.centerX, ew.eaveY - 0.38, southShopZ);
  eastWingGroup.add(southLintel);

  // South-side half-rolled bamboo blind
  const southBlind = buildBambooBlind({
    width: southSpan - 0.16,
    dropHeight: 0.48,
    bambooMat: materials.bamboo,
    cordMat: materials.darkWood,
  });
  southBlind.position.set(ew.centerX, ew.eaveY - 0.42, southShopZ + 0.08);
  eastWingGroup.add(southBlind);
  bambooBlinds.push({ pivot: southBlind, axis: 'x', phase: 0.4 });

  // Compact timber & blue-tile awning over south counter
  const southAwning = buildShopAwning({
    width: southSpan + 0.14,
    depth: 0.56,
    dropY: 0.28,
    roofMat: materials.roofDeck,
    trimMat: materials.roofRibs,
    woodMat: materials.warmWood,
    darkWoodMat: materials.darkWood,
  });
  southAwning.position.set(ew.centerX, ew.eaveY - 0.26, southShopZ + 0.06);
  eastWingGroup.add(southAwning);

  // 2f. East Alley-Facing Facade (x = 4.72) — North Plaster Wall + Open Sales Window, Awning & Bamboo Blind
  // North solid wall section (z ∈ [-5.70, -1.72])
  const eastNorthLen = 3.98;
  const eastNorthCenterZ = (-5.70 + -1.72) * 0.5;
  const eastNorthDado = createBox(0.22, 0.88, eastNorthLen, materials.greyBrick, { uvScale: 1.4 });
  eastNorthDado.position.set(ewEastX, 0.44, eastNorthCenterZ);
  eastWingGroup.add(eastNorthDado);

  const eastNorthPlaster = createBox(0.20, 2.08, eastNorthLen, materials.plaster, {
    uvScale: 2.0,
    clampV: true,
  });
  eastNorthPlaster.position.set(ewEastX, 0.88 + 1.04, eastNorthCenterZ);
  eastWingGroup.add(eastNorthPlaster);

  // High transom lattice accent window on the north alley wall
  const alleyHighWin = buildOpenLatticeWindow({
    width: 1.35,
    height: 0.62,
    thickness: 0.08,
    woodMat: materials.darkWood,
    accentWoodMat: materials.warmWood,
    glassMat: materials.windowGlass,
    rainStreakMat: windowRainMat,
    rainStreakOffsetZ: 0.048,
  });
  alleyHighWin.rotation.y = Math.PI * 0.5;
  alleyHighWin.position.set(ewEastX + 0.08, 2.15, -3.72);
  eastWingGroup.add(alleyHighWin);

  // South-mid open sales window section (z ∈ [-1.58, 2.82], span = 4.40m)
  const eastWinSpan = 4.40;
  const eastWinCenterZ = (-1.58 + 2.82) * 0.5;

  const eastBrickBase = createBox(0.20, 0.48, eastWinSpan, materials.greyBrick, { uvScale: 1.3 });
  eastBrickBase.position.set(ewEastX, 0.24, eastWinCenterZ);
  eastWingGroup.add(eastBrickBase);

  const eastWoodSkirt = createBox(0.18, 0.56, eastWinSpan, materials.warmWood, { uvScale: 1.3 });
  eastWoodSkirt.position.set(ewEastX, 0.48 + 0.28, eastWinCenterZ);
  eastWingGroup.add(eastWoodSkirt);

  const eastCounterTop = createBox(0.40, 0.075, eastWinSpan + 0.06, materials.darkWood, {
    name: 'EastWing_AlleyCounter',
  });
  eastCounterTop.position.set(ewEastX + 0.08, 1.075, eastWinCenterZ);
  eastWingGroup.add(eastCounterTop);

  const eastHeaderBeam = createBox(0.16, 0.16, ew.depth - 0.12, materials.darkWood);
  eastHeaderBeam.position.set(ewEastX, ew.eaveY - 0.08, ew.centerZ);
  eastWingGroup.add(eastHeaderBeam);

  const eastLintel = createBox(0.12, 0.09, eastWinSpan, materials.warmWood);
  eastLintel.position.set(ewEastX, ew.eaveY - 0.38, eastWinCenterZ);
  eastWingGroup.add(eastLintel);

  // East alley protruding timber awning with diagonal knee braces & curved blue-tile shed roof
  const eastAwning = buildShopAwning({
    width: eastWinSpan + 0.24,
    depth: 0.72,
    dropY: 0.34,
    roofMat: materials.roofDeck,
    trimMat: materials.roofRibs,
    woodMat: materials.warmWood,
    darkWoodMat: materials.darkWood,
  });
  eastAwning.rotation.y = Math.PI * 0.5;
  eastAwning.position.set(ewEastX + 0.06, ew.eaveY - 0.26, eastWinCenterZ);
  eastWingGroup.add(eastAwning);

  // Half-rolled bamboo blind hanging across the East alley open sales window
  const eastBlind = buildBambooBlind({
    width: eastWinSpan - 0.18,
    dropHeight: 0.52,
    bambooMat: materials.bamboo,
    cordMat: materials.darkWood,
  });
  eastBlind.rotation.y = Math.PI * 0.5;
  eastBlind.position.set(ewEastX + 0.08, ew.eaveY - 0.42, eastWinCenterZ);
  eastWingGroup.add(eastBlind);
  bambooBlinds.push({ pivot: eastBlind, axis: 'z', phase: 1.9 });

  // 2g. East Wing Curved Flying-Eave Blue-Tile Roof (ridge along Z, eaveY = 2.96, ridgeY = 4.65)
  // Rotated +Math.PI/2 around Y: local +X -> world -Z (north), local -X -> world +Z (south),
  // local +Z -> world +X (east alley), local -Z -> world -X (west courtyard).
  // Clamp local -Z (world west courtyard slope) where local X > 0.05 (world z < -1.45) so it
  // terminates smoothly inside the Main Hall L-valley above y = 3.35 and NEVER intrudes into Main Hall interior!
  const eastWingRoof = buildChineseRoof({
    name: 'EastWing_Roof',
    ridgeHalfXNeg: 3.55, // south ridge end at world z = -1.4 + 3.55 = 2.15
    ridgeHalfXPos: 3.45, // north ridge end at world z = -1.4 - 3.45 = -4.85
    eaveHalfXNeg: 4.92,  // south eave edge at world z = -1.4 + 4.92 = 3.52
    eaveHalfXPos: 4.88,  // north eave edge at world z = -1.4 - 4.88 = -6.28
    eaveHalfZPos: 2.28,  // east alley eave at world x = 3.0 + 2.28 = 5.28 (matches drip x = 5.25)
    eaveHalfZNeg: 2.28,  // west courtyard eave at world x = 3.0 - 2.28 = 0.72 (matches drip x = 0.75)
    eaveY: ew.eaveY,
    ridgeY: ew.ridgeY,
    uplift: 0.36,
    cornerFlare: 0.24,
    deckThickness: 0.085,
    tileSpacing: 0.25,
    rafterSpacing: 0.46,
    includeDougong: true,
    dougongCountX: 6,
    // World z = centerZ - localX = -1.4 - localX.
    // For localX > -0.15 (world z < -1.25), smoothly pull negZ (world west) maxV from 1.0 to 0.62
    // so world x stays >= 1.56 (y >= 3.38 > mainHall.eaveY = 3.18) inside Main Hall!
    negZMaxV: (u) => {
      // u = 0 is localX = 0 (world z = -1.4); u > 0 goes north into Main Hall
      const t = smoothstep(-0.30, 0.18, u);
      return lerp(1.0, 0.60, t);
    },
    materials,
  });
  eastWingRoof.position.set(ew.centerX, 0, ew.centerZ);
  eastWingRoof.rotation.y = Math.PI * 0.5;
  eastWingGroup.add(eastWingRoof);

  // Rain streak drip curtains along East Wing eaves (west courtyard, south street, east alley)
  const ewWestEaveRain = new THREE.Mesh(new THREE.PlaneGeometry(4.45, 0.44), eaveRainMat);
  ewWestEaveRain.name = 'EastWing_WestEaveRain';
  ewWestEaveRain.rotation.y = Math.PI * 0.5;
  ewWestEaveRain.position.set(0.74, ew.eaveY - 0.22, 1.25);
  ewWestEaveRain.userData.noOutline = true;
  ewWestEaveRain.renderOrder = 2;
  eastWingGroup.add(ewWestEaveRain);

  const ewSouthEaveRain = new THREE.Mesh(new THREE.PlaneGeometry(4.35, 0.44), eaveRainMat);
  ewSouthEaveRain.name = 'EastWing_SouthEaveRain';
  ewSouthEaveRain.position.set(ew.centerX, ew.eaveY - 0.22, 3.52);
  ewSouthEaveRain.userData.noOutline = true;
  ewSouthEaveRain.renderOrder = 2;
  eastWingGroup.add(ewSouthEaveRain);

  const ewEastEaveRain = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 0.44), eaveRainMat);
  ewEastEaveRain.name = 'EastWing_EastEaveRain';
  ewEastEaveRain.rotation.y = Math.PI * 0.5;
  ewEastEaveRain.position.set(5.26, ew.eaveY - 0.22, ew.centerZ);
  ewEastEaveRain.userData.noOutline = true;
  ewEastEaveRain.renderOrder = 2;
  eastWingGroup.add(ewEastEaveRain);

  group.add(eastWingGroup);

  // =========================================================================
  // 3. SOUTH ENCLOSURE LOW WALL, WEST COURTYARD WALL, LEAK WINDOWS & GATEHOUSE
  // =========================================================================
  const sw = ZONES.southWall;
  const wl = sw.westLowWall;
  const gh = sw.gatehouse;
  const enclosureGroup = new THREE.Group();
  enclosureGroup.name = 'SouthWall_And_Gatehouse';

  // 3a. South West Low Wall (x ∈ [-6.4, -1.3], z = 4.4, baseY = 0.14, topY = 1.49)
  // Built around TWO real hollow apertures for traditional carved leak windows (海棠形 & 八角形漏窗)
  const wallT = sw.thickness; // 0.28
  const wallTopY = wl.topY;   // 1.49
  const winBotY = 0.64;
  const winTopY = 1.24;
  const winH = winTopY - winBotY;

  const southWallGroup = new THREE.Group();
  southWallGroup.name = 'SouthWest_LowWall';

  // Continuous grey brick foundation plinth extending from street level (0.0) to y = 0.44
  const swBrickBase = createBox(wl.width + 0.06, 0.44, wallT + 0.05, materials.greyBrick, {
    uvScale: 1.2,
  });
  swBrickBase.position.set((wl.minX + wl.maxX) * 0.5, 0.22, sw.z);
  southWallGroup.add(swBrickBase);

  // Wall piers and window bays along x ∈ [-6.4, -1.3]
  const southWin1 = { x0: -5.34, x1: -4.48, style: 'octagon' };
  const southWin2 = { x0: -3.20, x1: -2.30, style: 'begonia' };
  const piers = [
    [wl.minX, southWin1.x0],
    [southWin1.x1, southWin2.x0],
    [southWin2.x1, wl.maxX],
  ];

  // Full-height plaster piers between windows
  for (let i = 0; i < piers.length; i++) {
    const [x0, x1] = piers[i];
    const pw = x1 - x0;
    const pcx = (x0 + x1) * 0.5;
    const ph = wallTopY - 0.44;
    const pier = createBox(pw, ph, wallT, materials.plaster, {
      uvScale: 1.8,
      clampV: true,
    });
    pier.position.set(pcx, 0.44 + ph * 0.5, sw.z);
    southWallGroup.add(pier);
  }

  // Sill & lintel plaster strips + hollow carved leak windows
  for (const wDef of [southWin1, southWin2]) {
    const ww = wDef.x1 - wDef.x0;
    const wcx = (wDef.x0 + wDef.x1) * 0.5;

    const sillPlaster = createBox(ww, winBotY - 0.44, wallT, materials.plaster, {
      uvScale: 1.8,
      clampV: true,
    });
    sillPlaster.position.set(wcx, 0.44 + (winBotY - 0.44) * 0.5, sw.z);
    southWallGroup.add(sillPlaster);

    const lintelPlaster = createBox(ww, wallTopY - winTopY, wallT, materials.plaster, {
      uvScale: 1.8,
      clampV: true,
    });
    lintelPlaster.position.set(wcx, winTopY + (wallTopY - winTopY) * 0.5, sw.z);
    southWallGroup.add(lintelPlaster);

    const leakWin = buildGardenLeakWindow({
      width: ww,
      height: winH,
      depth: wallT,
      style: wDef.style,
      stoneMat: materials.greyBrick,
      woodMat: materials.darkWood,
    });
    leakWin.name = `SouthWall_LeakWindow_${wDef.style}`;
    leakWin.position.set(wcx, winBotY + winH * 0.5, sw.z);
    southWallGroup.add(leakWin);
  }

  // Glazed blue tile wall coping along top of South West Low Wall
  const swCoping = buildWallCoping(wl.width + 0.08, wallT, materials.roofDeck, materials.roofRidge);
  swCoping.position.set((wl.minX + wl.maxX) * 0.5, wallTopY - 0.01, sw.z);
  southWallGroup.add(swCoping);

  // Corner brick pilaster at SW corner (-6.4, 4.4)
  const swCornerPier = createBox(0.38, wallTopY + 0.06, 0.38, materials.greyBrick, { uvScale: 1.2 });
  swCornerPier.position.set(wl.minX + 0.04, (wallTopY + 0.06) * 0.5, sw.z);
  southWallGroup.add(swCornerPier);

  // Damp sculpted moss tufts along both faces of South West Low Wall
  const swMossStreet = buildMossTuftCluster(202, 14, 4.6, 0.22, [
    materials.mossDark,
    materials.mossLight,
  ]);
  swMossStreet.position.set((wl.minX + wl.maxX) * 0.5, 0.0, sw.z + wallT * 0.5 + 0.08);
  southWallGroup.add(swMossStreet);

  const swMossCourt = buildMossTuftCluster(203, 10, 4.4, 0.22, [
    materials.mossDark,
    materials.mossLight,
  ]);
  swMossCourt.position.set((wl.minX + wl.maxX) * 0.5, ELEVATIONS.courtyard, sw.z - wallT * 0.5 - 0.08);
  southWallGroup.add(swMossCourt);

  enclosureGroup.add(southWallGroup);

  // 3b. Matching West Courtyard Low Wall (x = -6.36, z ∈ [-1.6, 4.4]) enclosing west side cleanly
  const westWallGroup = new THREE.Group();
  westWallGroup.name = 'WestCourtyard_LowWall';
  const westWallX = wl.minX + 0.04;
  const westWallZ0 = mh.maxZ; // -1.6
  const westWallZ1 = sw.z;    // 4.4
  const westWallLen = westWallZ1 - westWallZ0; // 6.0m

  const wwBrickBase = createBox(wallT + 0.05, 0.44, westWallLen, materials.greyBrick, {
    uvScale: 1.2,
  });
  wwBrickBase.position.set(westWallX, 0.22, (westWallZ0 + westWallZ1) * 0.5);
  westWallGroup.add(wwBrickBase);

  // Single hollow octagonal leak window on west wall around z ∈ [0.15, 1.05]
  const wwWinZ0 = 0.15;
  const wwWinZ1 = 1.05;
  const wwPiers = [
    [westWallZ0, wwWinZ0],
    [wwWinZ1, westWallZ1],
  ];
  for (const [z0, z1] of wwPiers) {
    const len = z1 - z0;
    const ph = wallTopY - 0.44;
    const p = createBox(wallT, ph, len, materials.plaster, { uvScale: 1.8, clampV: true });
    p.position.set(westWallX, 0.44 + ph * 0.5, (z0 + z1) * 0.5);
    westWallGroup.add(p);
  }

  const wwSill = createBox(wallT, winBotY - 0.44, wwWinZ1 - wwWinZ0, materials.plaster, {
    uvScale: 1.8,
    clampV: true,
  });
  wwSill.position.set(westWallX, 0.44 + (winBotY - 0.44) * 0.5, (wwWinZ0 + wwWinZ1) * 0.5);
  westWallGroup.add(wwSill);

  const wwLintel = createBox(wallT, wallTopY - winTopY, wwWinZ1 - wwWinZ0, materials.plaster, {
    uvScale: 1.8,
    clampV: true,
  });
  wwLintel.position.set(westWallX, winTopY + (wallTopY - winTopY) * 0.5, (wwWinZ0 + wwWinZ1) * 0.5);
  westWallGroup.add(wwLintel);

  const westLeakWin = buildGardenLeakWindow({
    width: wwWinZ1 - wwWinZ0,
    height: winH,
    depth: wallT,
    style: 'octagon',
    stoneMat: materials.greyBrick,
    woodMat: materials.darkWood,
  });
  westLeakWin.rotation.y = Math.PI * 0.5;
  westLeakWin.position.set(westWallX, winBotY + winH * 0.5, (wwWinZ0 + wwWinZ1) * 0.5);
  westWallGroup.add(westLeakWin);

  const wwCoping = buildWallCoping(westWallLen + 0.04, wallT, materials.roofDeck, materials.roofRidge);
  wwCoping.rotation.y = Math.PI * 0.5;
  wwCoping.position.set(westWallX, wallTopY - 0.01, (westWallZ0 + westWallZ1) * 0.5);
  westWallGroup.add(wwCoping);

  const wwMoss = buildMossTuftCluster(204, 12, 0.22, 5.2, [
    materials.mossDark,
    materials.mossLight,
  ]);
  wwMoss.position.set(westWallX - wallT * 0.5 - 0.08, 0.0, (westWallZ0 + westWallZ1) * 0.5);
  westWallGroup.add(wwMoss);

  enclosureGroup.add(westWallGroup);

  // 3c. Timber Flying-Eave Gatehouse (木构飞檐门楼, x ∈ [-1.3, 1.5], centerX = 0.1, z = 4.4)
  //     eaveY = 2.28, ridgeY = 3.12 (strictly clears sightline to Main Hall plaque)
  const gateGroup = new THREE.Group();
  gateGroup.name = 'South_Gatehouse';

  // Stone threshold stepping cleanly from south street (0.0) into raised courtyard (0.14)
  const gateThreshold = createBox(gh.width - 0.12, 0.16, 0.56, materials.wetStone, {
    name: 'Gatehouse_Threshold',
    uvScale: 1.1,
  });
  gateThreshold.position.set(gh.centerX, 0.08, gh.z);
  gateGroup.add(gateThreshold);

  const gateStepOuter = createBox(gh.width - 0.24, 0.075, 0.26, materials.wetStone, {
    uvScale: 1.1,
  });
  gateStepOuter.position.set(gh.centerX, 0.0375, gh.z + 0.36);
  gateGroup.add(gateStepOuter);

  // Flanking masonry cheek piers & sturdy wooden gate pillars
  const leftPostX = gh.minX + 0.18;  // -1.12
  const rightPostX = gh.maxX - 0.18; // +1.32
  const postH = gh.eaveY;

  for (const [idx, px] of [leftPostX, rightPostX].entries()) {
    const col = buildTimberColumn(postH, 0.095, materials.lacquerRed, materials.wetStone);
    col.name = `Gatehouse_Pillar_${idx}`;
    col.position.set(px, 0.0, gh.z);
    gateGroup.add(col);

    // Sculpted stone drum plinth flanking the exterior foot of each gate post
    const drumBase = createBox(0.24, 0.42, 0.36, materials.wetStone, { uvScale: 0.9 });
    drumBase.position.set(px + (idx === 0 ? -0.14 : 0.14), 0.21, gh.z + 0.12);
    gateGroup.add(drumBase);
  }

  // Gatehouse top lintel (门楣), ornate fascia beam (额枋), 4 hexagonal door pins (门簪), & queti brackets
  const gateLintel = createBox(gh.width + 0.10, 0.18, 0.22, materials.darkWood, {
    name: 'Gatehouse_Lintel',
  });
  gateLintel.position.set(gh.centerX, gh.eaveY - 0.10, gh.z);
  gateGroup.add(gateLintel);

  const gateSubBeam = createBox(gh.width - 0.24, 0.10, 0.16, materials.warmWood);
  gateSubBeam.position.set(gh.centerX, gh.eaveY - 0.30, gh.z);
  gateGroup.add(gateSubBeam);

  // 4 hexagonal wooden MenZan (门簪) studs projecting forward from the door lintel
  const menzanGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.12, 6);
  menzanGeo.rotateX(Math.PI * 0.5);
  for (const offset of [-0.72, -0.24, 0.24, 0.72]) {
    const pin = new THREE.Mesh(menzanGeo, materials.copper);
    pin.position.set(gh.centerX + offset, gh.eaveY - 0.24, gh.z + 0.12);
    pin.castShadow = true;
    gateGroup.add(pin);
  }

  // Queti brackets inside gate opening
  const gQuetiL = buildQuetiBracket(1, materials.warmWood, materials.darkWood);
  gQuetiL.position.set(leftPostX + 0.08, gh.eaveY - 0.31, gh.z);
  gateGroup.add(gQuetiL);

  const gQuetiR = buildQuetiBracket(-1, materials.warmWood, materials.darkWood);
  gQuetiR.position.set(rightPostX - 0.08, gh.eaveY - 0.31, gh.z);
  gateGroup.add(gQuetiR);

  // Twin Open Vermilion/Dark-Lacquer Wooden Doors (微向内敞开约 65°, 配铜环门钉)
  const buildGateDoorLeaf = (sideSign) => {
    // sideSign = -1 for left leaf (extends local +X from hinge), +1 for right leaf (extends local -X)
    const dir = -sideSign;
    const leafW = 1.08;
    const leafH = 1.80;
    const leafT = 0.068;

    const hinge = new THREE.Group();
    hinge.name = `Gatehouse_DoorLeaf_${sideSign < 0 ? 'Left' : 'Right'}`;

    // Main lacquered plank slab
    const panel = createBox(leafW, leafH, leafT, materials.lacquerRed);
    panel.position.set(dir * leafW * 0.5, leafH * 0.5, 0);
    hinge.add(panel);

    // Dark wood perimeter stiles & central rail
    const topStile = createBox(leafW + 0.02, 0.08, leafT + 0.018, materials.darkWood);
    topStile.position.set(dir * leafW * 0.5, leafH - 0.04, 0);
    hinge.add(topStile);

    const botStile = createBox(leafW + 0.02, 0.10, leafT + 0.018, materials.darkWood);
    botStile.position.set(dir * leafW * 0.5, 0.05, 0);
    hinge.add(botStile);

    const midRail = createBox(leafW, 0.07, leafT + 0.016, materials.darkWood);
    midRail.position.set(dir * leafW * 0.5, leafH * 0.44, 0);
    hinge.add(midRail);

    // Copper corner kick-plate & decorative door studs (门钉 4 cols x 3 rows on both faces)
    const studGeo = new THREE.SphereGeometry(0.018, 7, 5);
    for (const faceZ of [-1, 1]) {
      for (let r = 0; r < 3; r++) {
        const sy = 1.18 + r * 0.22;
        for (let c = 0; c < 4; c++) {
          const sx = dir * (0.18 + c * 0.24);
          const stud = new THREE.Mesh(studGeo, materials.copper);
          stud.position.set(sx, sy, faceZ * (leafT * 0.5 + 0.008));
          stud.userData.noOutline = true;
          hinge.add(stud);
        }
      }

      // Sculpted brass knocker plate & hanging copper ring (铜环)
      const knockerX = dir * (leafW - 0.24);
      const knockerY = 0.96;
      const plate = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.068, 0.018, 8),
        materials.copper
      );
      plate.rotation.x = Math.PI * 0.5;
      plate.position.set(knockerX, knockerY, faceZ * (leafT * 0.5 + 0.01));
      plate.userData.noOutline = true;
      hinge.add(plate);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.052, 0.011, 7, 14),
        materials.goldTrim
      );
      ring.position.set(knockerX, knockerY - 0.055, faceZ * (leafT * 0.5 + 0.028));
      ring.userData.noOutline = true;
      hinge.add(ring);
    }

    return hinge;
  };

  const openRad = (86 * Math.PI) / 180;
  const leftDoor = buildGateDoorLeaf(-1);
  leftDoor.position.set(leftPostX + 0.09, ELEVATIONS.courtyard + 0.02, gh.z - 0.02);
  leftDoor.rotation.y = +openRad; // Swings cleanly inward (-Z) into courtyard
  gateGroup.add(leftDoor);

  const rightDoor = buildGateDoorLeaf(1);
  rightDoor.position.set(rightPostX - 0.09, ELEVATIONS.courtyard + 0.02, gh.z - 0.02);
  rightDoor.rotation.y = -openRad; // Swings cleanly inward (-Z) into courtyard
  gateGroup.add(rightDoor);

  // Miniature Flying-Eave Glazed Blue-Tile Roof over Gatehouse (ridgeY = 3.12, eaveY = 2.28)
  const gateRoof = buildChineseRoof({
    name: 'Gatehouse_Roof',
    ridgeHalfXNeg: 1.05,
    ridgeHalfXPos: 1.05,
    eaveHalfXNeg: 1.88,
    eaveHalfXPos: 1.88,
    eaveHalfZPos: 0.65, // south eave edge at z = 4.4 + 0.65 = 5.05 (matches EAVE_DRIP_POINTS)
    eaveHalfZNeg: 0.65,
    eaveY: gh.eaveY,
    ridgeY: gh.ridgeY,
    uplift: 0.22,
    cornerFlare: 0.16,
    deckThickness: 0.068,
    tileSpacing: 0.22,
    rafterSpacing: 0.36,
    includeDougong: true,
    dougongCountX: 4,
    materials,
  });
  gateRoof.position.set(gh.centerX, 0, gh.z);
  gateGroup.add(gateRoof);

  // Rain streak drip curtain along Gatehouse front eave
  const gateEaveRain = new THREE.Mesh(new THREE.PlaneGeometry(3.45, 0.38), eaveRainMat);
  gateEaveRain.name = 'Gatehouse_EaveRain';
  gateEaveRain.position.set(gh.centerX, gh.eaveY - 0.19, gh.z + 0.65);
  gateEaveRain.userData.noOutline = true;
  gateEaveRain.renderOrder = 2;
  gateGroup.add(gateEaveRain);

  enclosureGroup.add(gateGroup);

  // 3d. Short East Flanking Wall Stub beside Gatehouse (clean finish without touching holoAlleySign at x=2.1, z=4.6)
  const stubW = 0.48;
  const stubX = gh.maxX + stubW * 0.5 - 0.04;
  const eastStubGroup = new THREE.Group();
  eastStubGroup.name = 'Gatehouse_EastStubWall';

  const stubBrick = createBox(stubW, 0.44, wallT + 0.04, materials.greyBrick, { uvScale: 1.2 });
  stubBrick.position.set(stubX, 0.22, sw.z);
  eastStubGroup.add(stubBrick);

  const stubPlaster = createBox(stubW, wallTopY - 0.44, wallT, materials.plaster, {
    uvScale: 1.8,
    clampV: true,
  });
  stubPlaster.position.set(stubX, 0.44 + (wallTopY - 0.44) * 0.5, sw.z);
  eastStubGroup.add(stubPlaster);

  const stubCoping = buildWallCoping(stubW + 0.06, wallT, materials.roofDeck, materials.roofRidge);
  stubCoping.position.set(stubX, wallTopY - 0.01, sw.z);
  eastStubGroup.add(stubCoping);

  enclosureGroup.add(eastStubGroup);

  // 3e. East Alley Entrance Corner Grey-Brick Wall Pier (转角青砖墙垛)
  // Frames the street-to-alley turn at (x ≈ 4.86..5.20, z ≈ 2.68..3.24) without obstructing alley or vending machine
  const alleyPierGroup = new THREE.Group();
  alleyPierGroup.name = 'EastAlley_CornerBrickPier';

  const pierBase = createBox(0.48, 0.34, 0.64, materials.wetStone, { uvScale: 1.0 });
  pierBase.position.set(4.92, 0.17, 2.96);
  alleyPierGroup.add(pierBase);

  const pierMain = createBox(0.40, 1.26, 0.56, materials.greyBrick, { uvScale: 1.1 });
  pierMain.position.set(4.92, 0.34 + 0.63, 2.96);
  alleyPierGroup.add(pierMain);

  // Short eastern return wing defining alley mouth depth
  const pierWing = createBox(0.32, 1.38, 0.30, materials.greyBrick, { uvScale: 1.1 });
  pierWing.position.set(5.16, 0.69, 2.86);
  alleyPierGroup.add(pierWing);

  // Tile coping crown on corner brick pier
  const pierCap = buildWallCoping(0.62, 0.44, materials.roofDeck, materials.roofRidge);
  pierCap.rotation.y = Math.PI * 0.5;
  pierCap.position.set(4.94, 1.59, 2.96);
  alleyPierGroup.add(pierCap);

  const pierMoss = buildMossTuftCluster(305, 6, 0.42, 0.48, [
    materials.mossDark,
    materials.mossLight,
  ]);
  pierMoss.position.set(5.12, 0.0, 3.16);
  alleyPierGroup.add(pierMoss);

  enclosureGroup.add(alleyPierGroup);
  group.add(enclosureGroup);

  // =========================================================================
  // 4. Stylized Anime Cel Outlines (hard-surface EdgesGeometry; skips glass/rain/moss)
  // =========================================================================
  addEdgeOutline(mainHallGroup, { threshold: 28, color: PALETTE.outlineInk, opacity: 0.74 });
  addEdgeOutline(eastWingGroup, { threshold: 28, color: PALETTE.outlineInk, opacity: 0.74 });
  addEdgeOutline(enclosureGroup, { threshold: 28, color: PALETTE.outlineInk, opacity: 0.76 });

  // Subtle organic hull outlines on sculpted moss tufts for cohesive anime styling
  for (const mossObj of [matouMoss, swMossStreet, swMossCourt, wwMoss, pierMoss]) {
    for (const child of mossObj.children) {
      if (child.isMesh) {
        child.userData.noOutline = false;
        addHullOutline(child, { scale: 1.07, color: PALETTE.foliageShade });
        child.userData.noOutline = true;
      }
    }
  }

  // =========================================================================
  // 5. Diagnostics & Frame Update Loop
  // =========================================================================
  const diagnostics = {
    slidingDoorOffset: 0,
    rainStreakCount: rainStreakMaterials.length,
    bambooBlindCount: bambooBlinds.length,
  };

  /**
   * 14-second smooth cycle for the East Wing wooden sliding lattice door:
   *   [0.0, 1.5)  : rest closed (0.00m)
   *   [1.5, 6.5)  : smooth ease-in-out open (0.00m -> 0.42m)
   *   [6.5, 8.5)  : rest open (0.42m)
   *   [8.5, 13.5) : smooth ease-in-out close (0.42m -> 0.00m)
   *   [13.5, 14.0): rest closed (0.00m)
   */
  const DOOR_CYCLE_SEC = 14.0;
  const DOOR_TRAVEL_M = 0.42;

  function computeSlidingDoorOffset(elapsed) {
    const t = ((elapsed % DOOR_CYCLE_SEC) + DOOR_CYCLE_SEC) % DOOR_CYCLE_SEC;
    if (t < 1.5) return 0;
    if (t < 6.5) {
      const p = (t - 1.5) / 5.0;
      return DOOR_TRAVEL_M * (p * p * (3 - 2 * p));
    }
    if (t < 8.5) return DOOR_TRAVEL_M;
    if (t < 13.5) {
      const p = (t - 8.5) / 5.0;
      return DOOR_TRAVEL_M * (1 - p * p * (3 - 2 * p));
    }
    return 0;
  }

  function update(elapsed = 0, _delta = 0) {
    // 1. East Wing sliding wooden lattice door
    const offset = computeSlidingDoorOffset(elapsed);
    slidingDoorGroup.position.z = slidingDoorBaseZ + offset;
    diagnostics.slidingDoorOffset = offset;

    // 2. Rainwater streaks sliding down lattice window glass & roof eaves
    for (let i = 0; i < rainStreakMaterials.length; i++) {
      rainStreakMaterials[i].uniforms.uTime.value = elapsed;
    }

    // 3. Gentle rainy-night breeze sway on half-rolled bamboo blinds
    for (let i = 0; i < bambooBlinds.length; i++) {
      const { pivot, phase } = bambooBlinds[i];
      const sway =
        0.014 +
        Math.sin(elapsed * 1.15 + phase) * 0.026 +
        Math.sin(elapsed * 2.35 + phase * 1.7) * 0.010;
      pivot.rotation.x = -sway;
    }
  }

  return {
    group,
    update,
    diagnostics,
  };
}
