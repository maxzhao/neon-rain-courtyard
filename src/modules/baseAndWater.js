import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import {
  RENDER_LAYERS,
  BASE,
  ELEVATIONS,
  ZONES,
  ANCHORS,
  EAVE_DRIP_POINTS,
  PALETTE,
} from '../core/layout.js';
import {
  createToonMaterial,
  addEdgeOutline,
  createWetReflectorShader,
  createWaterRippleMaterial,
} from '../core/toonPipeline.js';

const STONE_TILE_WORLD_SPAN = 3.4;

/**
 * Clones a shared procedural texture with independent repeat tiling
 * without mutating the source texture in the shared texture bank.
 */
function cloneTiledTexture(sourceTex, repeatX, repeatY) {
  if (!sourceTex) return null;
  const tex = sourceTex.clone();
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

function createBoxMesh(
  name,
  width,
  height,
  depth,
  material,
  x,
  y,
  z,
  { castShadow = true, receiveShadow = true, noOutline = false } = {}
) {
  const geo = new THREE.BoxGeometry(width, height, depth);
  const mesh = new THREE.Mesh(geo, material);
  mesh.name = name;
  mesh.position.set(x, y, z);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  mesh.layers.set(RENDER_LAYERS.SOLID);
  if (noOutline) {
    mesh.userData.noOutline = true;
  }
  return mesh;
}

/**
 * Creates a flat paving slab mesh whose top face sits at exact `topY`
 * and whose UV repeat matches consistent physical flagstone proportions.
 */
function createPavingSlab(
  name,
  minX,
  maxX,
  minZ,
  maxZ,
  bottomY,
  topY,
  baseStoneTex,
  {
    color = 0x9ab0c4,
    wetness = 0.65,
    shadeColor = PALETTE.coolShade,
    shadeStrength = 0.62,
    castShadow = false,
    receiveShadow = true,
    noOutline = false,
    sideMaterial = null,
  } = {}
) {
  const width = maxX - minX;
  const depth = maxZ - minZ;
  const height = topY - bottomY;
  const centerX = (minX + maxX) * 0.5;
  const centerZ = (minZ + maxZ) * 0.5;
  const centerY = (bottomY + topY) * 0.5;

  const topTex = cloneTiledTexture(
    baseStoneTex,
    Math.max(0.5, width / STONE_TILE_WORLD_SPAN),
    Math.max(0.5, depth / STONE_TILE_WORLD_SPAN)
  );

  const topMat = createToonMaterial({
    color,
    map: topTex,
    wetness,
    shadeColor,
    shadeStrength,
    wetSpecColor: PALETTE.wetSpecCool,
    roughness: 0.36,
  });

  let material = topMat;
  if (sideMaterial) {
    // BoxGeometry material order: +x, -x, +y (top), -y (bottom), +z, -z
    material = [
      sideMaterial,
      sideMaterial,
      topMat,
      sideMaterial,
      sideMaterial,
      sideMaterial,
    ];
  }

  return createBoxMesh(name, width, height, depth, material, centerX, centerY, centerZ, {
    castShadow,
    receiveShadow,
    noOutline,
  });
}

/**
 * Builds the 16.0 x 16.0 sealed two-tier diorama plinth (Y in [-0.55, 0.00])
 * with dark metallic lower skirt, warm copper waist band at Y = -0.43,
 * recessed shadow reveal, and beveled blue-stone perimeter coping.
 */
function buildDioramaBase(materials) {
  const baseGroup = new THREE.Group();
  baseGroup.name = 'DioramaBasePlinth';

  const size = BASE.size; // 16.0
  const half = BASE.halfSize; // 8.0

  // 1. Sealed lower metallic base core: Y in [-0.55, -0.45]
  const lowerH = 0.10;
  const lowerCore = createBoxMesh(
    'BaseLowerMetalCore',
    size,
    lowerH,
    size,
    materials.baseMetal,
    0,
    BASE.bottomY + lowerH * 0.5,
    0,
    { castShadow: true, receiveShadow: true }
  );
  baseGroup.add(lowerCore);

  // 2. Warm copper trim waist inlay: Y = -0.43, height = 0.04 -> Y in [-0.45, -0.41]
  const copperTrim = createBoxMesh(
    'BaseCopperTrim',
    size - 0.04,
    BASE.copperTrimHeight,
    size - 0.04,
    materials.copperTrim,
    0,
    BASE.copperTrimY,
    0,
    { castShadow: false, receiveShadow: true }
  );
  baseGroup.add(copperTrim);

  // Corner copper accent plates flush within +/- 8.0
  const accentLen = 0.72;
  const accentThick = 0.025;
  const cornerInset = half - accentLen * 0.5 - 0.02;
  const facePos = half - accentThick * 0.5 - 0.005;
  const copperCornerSpecs = [
    [-cornerInset, facePos, accentLen, accentThick],
    [cornerInset, facePos, accentLen, accentThick],
    [-cornerInset, -facePos, accentLen, accentThick],
    [cornerInset, -facePos, accentLen, accentThick],
    [facePos, cornerInset, accentThick, accentLen],
    [facePos, -cornerInset, accentThick, accentLen],
    [-facePos, cornerInset, accentThick, accentLen],
    [-facePos, -cornerInset, accentThick, accentLen],
  ];
  copperCornerSpecs.forEach(([x, z, w, d], idx) => {
    baseGroup.add(
      createBoxMesh(
        `BaseCopperAccent_${idx}`,
        w,
        BASE.copperTrimHeight + 0.008,
        d,
        materials.copperTrimBright,
        x,
        BASE.copperTrimY,
        z,
        { castShadow: false, receiveShadow: true, noOutline: true }
      )
    );
  });

  // 3. Recessed mid dark-metal shadow reveal: Y in [-0.41, -0.26]
  const midH = 0.15;
  baseGroup.add(
    createBoxMesh(
      'BaseMidReveal',
      size - 0.10,
      midH,
      size - 0.10,
      materials.baseReveal,
      0,
      -0.41 + midH * 0.5,
      0,
      { castShadow: true, receiveShadow: true }
    )
  );

  // 4. Upper stone sub-deck sealing everything under paving & gutters: Y in [-0.26, -0.05]
  const subDeckH = 0.21;
  baseGroup.add(
    createBoxMesh(
      'BaseUpperStoneCore',
      size - 0.08,
      subDeckH,
      size - 0.08,
      materials.stoneDark,
      0,
      -0.26 + subDeckH * 0.5,
      0,
      { castShadow: true, receiveShadow: true }
    )
  );

  // 5. Upper beveled blue-stone perimeter coping frame (exact outer footprint +/- 8.0)
  // Lower stepped apron ring: Y in [-0.26, -0.10], outer 15.98
  const apronThick = 0.18;
  const apronH = 0.16;
  const apronY = -0.26 + apronH * 0.5;
  const apronSpan = size - 0.02;
  const apronOffset = half - 0.01 - apronThick * 0.5;

  baseGroup.add(
    createBoxMesh('BaseApronNorth', apronSpan, apronH, apronThick, materials.stoneTrim, 0, apronY, -apronOffset),
    createBoxMesh('BaseApronSouth', apronSpan, apronH, apronThick, materials.stoneTrim, 0, apronY, apronOffset),
    createBoxMesh(
      'BaseApronWest',
      apronThick,
      apronH,
      apronSpan - apronThick * 2,
      materials.stoneTrim,
      -apronOffset,
      apronY,
      0
    ),
    createBoxMesh(
      'BaseApronEast',
      apronThick,
      apronH,
      apronSpan - apronThick * 2,
      materials.stoneTrim,
      apronOffset,
      apronY,
      0
    )
  );

  // Upper coping stone rail: Y in [-0.10, -0.012], outer 16.00 (exact BASE bounds)
  const copingWidth = 0.17;
  const copingH = 0.088;
  const copingY = -0.10 + copingH * 0.5;
  const copingOffset = half - copingWidth * 0.5;

  baseGroup.add(
    createBoxMesh('BaseCopingNorth', size, copingH, copingWidth, materials.stoneCurb, 0, copingY, -copingOffset),
    createBoxMesh('BaseCopingSouth', size, copingH, copingWidth, materials.stoneCurb, 0, copingY, copingOffset),
    createBoxMesh(
      'BaseCopingWest',
      copingWidth,
      copingH,
      size - copingWidth * 2,
      materials.stoneCurb,
      -copingOffset,
      copingY,
      0
    ),
    createBoxMesh(
      'BaseCopingEast',
      copingWidth,
      copingH,
      size - copingWidth * 2,
      materials.stoneCurb,
      copingOffset,
      copingY,
      0
    )
  );

  // Micro-beveled top cap lip along the 4 edges: Y in [-0.012, 0.00], inset 0.015 from outer edge
  const bevelOuter = size - 0.03;
  const bevelWidth = 0.145;
  const bevelH = 0.012;
  const bevelY = -bevelH * 0.5;
  const bevelOffset = half - 0.015 - bevelWidth * 0.5;

  baseGroup.add(
    createBoxMesh(
      'BaseBevelCapNorth',
      bevelOuter,
      bevelH,
      bevelWidth,
      materials.stoneLight,
      0,
      bevelY,
      -bevelOffset,
      { castShadow: false, receiveShadow: true }
    ),
    createBoxMesh(
      'BaseBevelCapSouth',
      bevelOuter,
      bevelH,
      bevelWidth,
      materials.stoneLight,
      0,
      bevelY,
      bevelOffset,
      { castShadow: false, receiveShadow: true }
    ),
    createBoxMesh(
      'BaseBevelCapWest',
      bevelWidth,
      bevelH,
      bevelOuter - bevelWidth * 2,
      materials.stoneLight,
      -bevelOffset,
      bevelY,
      0,
      { castShadow: false, receiveShadow: true }
    ),
    createBoxMesh(
      'BaseBevelCapEast',
      bevelWidth,
      bevelH,
      bevelOuter - bevelWidth * 2,
      materials.stoneLight,
      bevelOffset,
      bevelY,
      0,
      { castShadow: false, receiveShadow: true }
    )
  );

  // Segmented coping joint notches around perimeter for handcrafted stonework feel
  const notchMat = materials.stoneDark;
  for (let i = -7; i <= 7; i += 2) {
    // South & North edge joints
    baseGroup.add(
      createBoxMesh(
        `CopingJointS_${i}`,
        0.024,
        0.092,
        0.025,
        notchMat,
        i,
        -0.056,
        half - 0.014,
        { castShadow: false, receiveShadow: false, noOutline: true }
      ),
      createBoxMesh(
        `CopingJointE_${i}`,
        0.025,
        0.092,
        0.024,
        notchMat,
        half - 0.014,
        -0.056,
        i,
        { castShadow: false, receiveShadow: false, noOutline: true }
      ),
      createBoxMesh(
        `CopingJointW_${i}`,
        0.025,
        0.092,
        0.024,
        notchMat,
        -half + 0.014,
        -0.056,
        i,
        { castShadow: false, receiveShadow: false, noOutline: true }
      )
    );
  }

  addEdgeOutline(baseGroup, { threshold: 26, color: PALETTE.outlineInk, opacity: 0.78 });
  return baseGroup;
}

/**
 * Builds the wet blue-stone L-shaped street/alley paving (Y = 0.00),
 * raised courtyard floor (Y = 0.14), gatehouse two-tier steps,
 * building stone plinths (Y in [0.14, 0.36]) & verandah steps.
 */
function buildPavingAndPlinths(materials, textures) {
  const pavingGroup = new THREE.Group();
  pavingGroup.name = 'StonePavingAndPlinths';

  const streetY = ELEVATIONS.street; // 0.0
  const courtyardY = ELEVATIONS.courtyard; // 0.14
  const plinthTopY = ELEVATIONS.interiorFloor - 0.004; // 0.356 (avoids Z-fighting with interior floor at 0.36)
  const gutterBottomY = ELEVATIONS.gutterBottom; // -0.05
  const gutterZ = ANCHORS.gutterZ; // 4.68
  const gutterHalfW = 0.12;
  const gutterMinZ = gutterZ - gutterHalfW; // 4.56
  const gutterMaxZ = gutterZ + gutterHalfW; // 4.80
  const stoneTex = textures?.stonePaving || null;

  const flatDeckGroup = new THREE.Group();
  flatDeckGroup.name = 'StreetAndCourtyardSlabs';

  // --- A. Street-level paving slabs (Y = 0.00), leaving exact open trench at Z in [4.56, 4.80] ---
  // 1. South street foreground slab (south of gutter)
  flatDeckGroup.add(
    createPavingSlab(
      'SouthStreetMainSlab',
      -7.84,
      7.84,
      gutterMaxZ,
      7.84,
      gutterBottomY,
      streetY,
      stoneTex,
      { color: 0xa4bad0, wetness: 0.65, sideMaterial: materials.stoneDark, noOutline: true }
    )
  );

  // 2. South street strips flanking and bridging the gutter line (Z in [4.46, 4.80])
  flatDeckGroup.add(
    // West corner apron (west of west gutter)
    createPavingSlab(
      'SouthStreetWestApron',
      -7.84,
      -6.35,
      4.46,
      gutterMaxZ,
      gutterBottomY,
      streetY,
      stoneTex,
      { color: 0x9fb4c8, wetness: 0.65, sideMaterial: materials.stoneDark, noOutline: true }
    ),
    // Gatehouse entry bridge sub-slab (between west & east gutter runs)
    createPavingSlab(
      'GatehouseEntrySubSlab',
      -1.45,
      1.65,
      4.46,
      gutterMaxZ,
      gutterBottomY,
      streetY,
      stoneTex,
      { color: 0xa4bad0, wetness: 0.65, sideMaterial: materials.stoneDark, noOutline: true }
    ),
    // East corner apron (under vending machine at x=3.9, z=4.7 and extending to east alley)
    createPavingSlab(
      'SouthStreetEastApron',
      3.35,
      7.84,
      4.46,
      gutterMaxZ,
      gutterBottomY,
      streetY,
      stoneTex,
      { color: 0xa4bad0, wetness: 0.65, sideMaterial: materials.stoneDark, noOutline: true }
    ),
    // Narrow strip between south wall face (z=4.46) and gutter north lip (z=4.56)
    createPavingSlab(
      'SouthGutterNorthLipWest',
      -6.35,
      -1.45,
      4.46,
      gutterMinZ,
      gutterBottomY,
      streetY,
      stoneTex,
      { color: 0x96abc0, wetness: 0.65, sideMaterial: materials.stoneDark, noOutline: true }
    ),
    createPavingSlab(
      'SouthGutterNorthLipEast',
      1.65,
      3.35,
      4.46,
      gutterMinZ,
      gutterBottomY,
      streetY,
      stoneTex,
      { color: 0x96abc0, wetness: 0.65, sideMaterial: materials.stoneDark, noOutline: true }
    )
  );

  // 3. East cyber alley slab (X in [4.84, 7.84], Z in [-7.84, 4.46])
  flatDeckGroup.add(
    createPavingSlab(
      'EastAlleySlab',
      4.84,
      7.84,
      -7.84,
      4.46,
      gutterBottomY,
      streetY,
      stoneTex,
      { color: 0x9db3c9, wetness: 0.68, sideMaterial: materials.stoneDark, noOutline: true }
    )
  );

  // 4. West garden strip & north perimeter backing deck (seals everything under buildings/courtyard)
  flatDeckGroup.add(
    createPavingSlab(
      'WestAndNorthBackingSlab',
      -7.84,
      4.84,
      -7.84,
      4.46,
      gutterBottomY,
      streetY,
      stoneTex,
      { color: 0x8ea3b8, wetness: 0.62, sideMaterial: materials.stoneDark, noOutline: true }
    )
  );

  // --- B. Raised central courtyard floor (Y = 0.14), leaving east courtyard gutter at X in [0.96, 1.16] ---
  flatDeckGroup.add(
    createPavingSlab(
      'CourtyardMainSlab',
      -6.34,
      0.96,
      -1.60,
      4.34,
      streetY,
      courtyardY,
      stoneTex,
      { color: 0xaec2d6, wetness: 0.65, sideMaterial: materials.stoneCurb, castShadow: true }
    ),
    // Raised stone forecourt south of East Wing (X in [1.16, 4.82], Z in [3.00, 4.44])
    createPavingSlab(
      'EastShopForecourtSlab',
      1.16,
      4.82,
      3.00,
      4.44,
      streetY,
      courtyardY,
      stoneTex,
      { color: 0xa6bad0, wetness: 0.65, sideMaterial: materials.stoneCurb, castShadow: true }
    ),
    // Courtyard strip east of the courtyard gutter south of East Wing plinth (X in [1.16, 1.48], Z in [3.88, 4.34])
    createPavingSlab(
      'CourtyardGutterBridgeUnderSteps',
      0.96,
      1.18,
      -0.76,
      0.36,
      streetY,
      courtyardY,
      stoneTex,
      { color: 0xa6bad0, wetness: 0.65, sideMaterial: materials.stoneCurb, noOutline: true }
    ),
    // Narrow stone curb sealing courtyard south end of gutter (Z in [3.88, 4.34])
    createPavingSlab(
      'CourtyardGutterSouthCap',
      0.96,
      1.16,
      3.88,
      4.34,
      streetY,
      courtyardY,
      stoneTex,
      { color: 0xa6bad0, wetness: 0.65, sideMaterial: materials.stoneCurb, noOutline: true }
    )
  );

  pavingGroup.add(flatDeckGroup);

  // --- C. Curbstones, staggered raised accent flagstones, and stepping stones ---
  const curbAndAccentGroup = new THREE.Group();
  curbAndAccentGroup.name = 'CurbsAndAccentStones';

  // Street curbstone edging along south wall & forecourt front
  curbAndAccentGroup.add(
    createBoxMesh(
      'WestLowWallCurb',
      5.14,
      0.045,
      0.11,
      materials.stoneCurb,
      (ZONES.southWall.westLowWall.minX + ZONES.southWall.westLowWall.maxX) * 0.5,
      streetY + 0.0225,
      4.50,
      { castShadow: true, receiveShadow: true }
    ),
    createBoxMesh(
      'EastForecourtFrontCurb',
      3.32,
      0.145,
      0.11,
      materials.stoneCurb,
      3.16,
      streetY + 0.0725,
      4.46,
      { castShadow: true, receiveShadow: true }
    ),
    // East alley curbstone bordering East Wing & forecourt
    createBoxMesh(
      'EastAlleyWestCurb',
      0.12,
      0.042,
      10.30,
      materials.stoneCurb,
      4.88,
      streetY + 0.021,
      -0.68,
      { castShadow: true, receiveShadow: true }
    ),
    // West garden strip low curb bordering Main Hall & courtyard west wall
    createBoxMesh(
      'WestGardenCurb',
      0.12,
      0.05,
      11.24,
      materials.stoneCurb,
      -6.44,
      streetY + 0.025,
      -1.18,
      { castShadow: true, receiveShadow: true }
    )
  );

  // Staggered raised blue-stone paving strips & stepping stones (subtle 10-14mm relief)
  const accentStones = [
    // South street flush flagstone accents (top at 0.002 < streetReflect 0.003, no outline)
    { name: 'StreetAccent_0', x: -5.55, z: 6.15, w: 1.38, d: 0.56, y: streetY, h: 0.002, mat: materials.stoneLight, noOutline: true },
    { name: 'StreetAccent_1', x: -3.45, z: 6.72, w: 1.52, d: 0.52, y: streetY, h: 0.002, mat: materials.stoneMid, noOutline: true },
    { name: 'StreetAccent_2', x: -0.75, z: 6.42, w: 1.26, d: 0.54, y: streetY, h: 0.002, mat: materials.stoneLight, noOutline: true },
    { name: 'StreetAccent_3', x: 1.48, z: 6.95, w: 1.44, d: 0.50, y: streetY, h: 0.002, mat: materials.stoneMid, noOutline: true },
    { name: 'StreetAccent_4', x: 5.05, z: 6.62, w: 1.36, d: 0.54, y: streetY, h: 0.002, mat: materials.stoneLight, noOutline: true },
    // East alley flush flagstone accents (top at 0.002 < streetReflect 0.003, no outline)
    { name: 'AlleyAccent_0', x: 6.35, z: 2.95, w: 0.62, d: 1.28, y: streetY, h: 0.002, mat: materials.stoneMid, noOutline: true },
    { name: 'AlleyAccent_1', x: 6.52, z: 0.45, w: 0.58, d: 1.34, y: streetY, h: 0.002, mat: materials.stoneLight, noOutline: true },
    { name: 'AlleyAccent_2', x: 6.24, z: -2.35, w: 0.62, d: 1.22, y: streetY, h: 0.002, mat: materials.stoneMid, noOutline: true },
    // West garden strip stepping stones (汀步石)
    { name: 'WestStepStone_0', x: -7.18, z: 3.10, w: 0.72, d: 0.48, y: streetY, h: 0.022, mat: materials.stoneLight },
    { name: 'WestStepStone_1', x: -7.12, z: 1.75, w: 0.68, d: 0.46, y: streetY, h: 0.022, mat: materials.stoneMid },
    { name: 'WestStepStone_2', x: -7.22, z: 0.35, w: 0.74, d: 0.48, y: streetY, h: 0.022, mat: materials.stoneLight },
    { name: 'WestStepStone_3', x: -7.14, z: -1.10, w: 0.68, d: 0.46, y: streetY, h: 0.022, mat: materials.stoneMid },
    { name: 'WestStepStone_4', x: -7.20, z: -2.55, w: 0.72, d: 0.48, y: streetY, h: 0.022, mat: materials.stoneLight },
    // Courtyard entrance axial runner flagstones (between gatehouse & Main Hall steps)
    { name: 'CourtyardPath_0', x: -0.95, z: 3.25, w: 1.15, d: 0.56, y: courtyardY, h: 0.011, mat: materials.stoneLight },
    { name: 'CourtyardPath_1', x: -1.45, z: 1.20, w: 1.12, d: 0.54, y: courtyardY, h: 0.011, mat: materials.stoneLight },
    { name: 'CourtyardPath_2', x: -2.15, z: -0.22, w: 1.22, d: 0.56, y: courtyardY, h: 0.011, mat: materials.stoneLight },
  ];

  for (const s of accentStones) {
    curbAndAccentGroup.add(
      createBoxMesh(s.name, s.w, s.h, s.d, s.mat, s.x, s.y + s.h * 0.5, s.z, {
        castShadow: false,
        receiveShadow: true,
        noOutline: Boolean(s.noOutline),
      })
    );
  }

  // --- D. Gatehouse Two-Tier Stone Steps (Y = 0.00 -> 0.07 -> 0.14) ---
  const gateStepsGroup = new THREE.Group();
  gateStepsGroup.name = 'GatehouseStoneSteps';
  const gx = ANCHORS.gatehouseCenter.x; // 0.1

  // Lower step (top at Y = 0.07)
  gateStepsGroup.add(
    createBoxMesh('GateStepLower', 2.26, 0.07, 0.34, materials.stoneStep, gx, 0.035, 4.71),
    // Subtle step nose lip
    createBoxMesh('GateStepLowerLip', 2.28, 0.018, 0.03, materials.stoneLight, gx, 0.061, 4.88, {
      castShadow: false,
      receiveShadow: true,
      noOutline: true,
    }),
    // Upper threshold step (top at Y = 0.14, flush with courtyard)
    createBoxMesh('GateStepUpper', 2.18, 0.14, 0.36, materials.stoneStep, gx, 0.07, 4.42),
    createBoxMesh('GateStepUpperLip', 2.20, 0.018, 0.03, materials.stoneLight, gx, 0.131, 4.60, {
      castShadow: false,
      receiveShadow: true,
      noOutline: true,
    }),
    // Flanking carved cheek curbs (垂带石)
    createBoxMesh('GateStepCheekWest', 0.14, 0.16, 0.50, materials.stoneCurb, gx - 1.16, 0.08, 4.61),
    createBoxMesh('GateStepCheekEast', 0.14, 0.16, 0.50, materials.stoneCurb, gx + 1.16, 0.08, 4.61)
  );
  curbAndAccentGroup.add(gateStepsGroup);

  // --- E. Main Hall & East Wing Raised Blue-Stone Plinths (Y in [0.14, 0.36]) & Verandah Steps ---
  const plinthGroup = new THREE.Group();
  plinthGroup.name = 'BuildingPlinthsAndSteps';

  // 1. Main Hall Plinth (X in [-6.44, 1.60], Z in [-6.84, -1.56], Y in [0.00, 0.356])
  plinthGroup.add(
    createPavingSlab(
      'MainHallPlinthCore',
      ZONES.mainHall.minX - 0.04,
      ZONES.mainHall.maxX,
      ZONES.mainHall.minZ - 0.04,
      ZONES.mainHall.maxZ + 0.04,
      streetY,
      plinthTopY,
      stoneTex,
      { color: 0x9fb5cb, wetness: 0.58, sideMaterial: materials.stonePlinthSide, castShadow: true }
    ),
    // Molded south cornice rim along Main Hall veranda (meets East Wing cornice cleanly at X = 1.16)
    createBoxMesh(
      'MainHallPlinthCorniceS',
      7.64,
      0.048,
      0.10,
      materials.stoneStep,
      -2.66,
      plinthTopY - 0.022,
      -1.54
    ),
    // Molded west cornice rim along Main Hall west wall
    createBoxMesh(
      'MainHallPlinthCorniceW',
      0.10,
      0.048,
      5.36,
      materials.stoneStep,
      -6.46,
      plinthTopY - 0.022,
      -4.20
    ),
    // Courtyard-level drip apron (散水) in front of Main Hall
    createBoxMesh(
      'MainHallDripApronS',
      7.42,
      0.022,
      0.28,
      materials.stoneCurb,
      -2.55,
      courtyardY + 0.011,
      -1.42,
      { castShadow: false, receiveShadow: true }
    )
  );

  // Main Hall central courtyard steps aligned with plaqueTingYu.x = -2.4
  const mhStepX = ANCHORS.plaqueTingYu.x; // -2.4
  plinthGroup.add(
    createBoxMesh(
      'MainHallStepLower',
      1.84,
      0.11,
      0.46,
      materials.stoneStep,
      mhStepX,
      courtyardY + 0.055,
      -1.31
    ),
    createBoxMesh(
      'MainHallStepUpper',
      1.80,
      plinthTopY - courtyardY,
      0.24,
      materials.stoneStep,
      mhStepX,
      courtyardY + (plinthTopY - courtyardY) * 0.5,
      -1.44
    ),
    createBoxMesh(
      'MainHallStepCheekW',
      0.14,
      0.24,
      0.48,
      materials.stoneCurb,
      mhStepX - 0.99,
      courtyardY + 0.12,
      -1.32
    ),
    createBoxMesh(
      'MainHallStepCheekE',
      0.14,
      0.24,
      0.48,
      materials.stoneCurb,
      mhStepX + 0.99,
      courtyardY + 0.12,
      -1.32
    )
  );

  // 2. East Wing Plinth (split into 2 non-overlapping blocks around Main Hall overlap)
  // North-East block: X in [1.60, 4.84], Z in [-5.84, -1.56]
  plinthGroup.add(
    createPavingSlab(
      'EastWingPlinthNorth',
      ZONES.mainHall.maxX,
      ZONES.eastWing.maxX + 0.04,
      ZONES.eastWing.minZ - 0.04,
      ZONES.mainHall.maxZ + 0.04,
      streetY,
      plinthTopY,
      stoneTex,
      { color: 0x9fb5cb, wetness: 0.58, sideMaterial: materials.stonePlinthSide, castShadow: true }
    ),
    // South wing block: X in [1.18, 4.84], Z in [-1.56, 3.04]
    createPavingSlab(
      'EastWingPlinthSouth',
      ZONES.eastWing.minX - 0.02,
      ZONES.eastWing.maxX + 0.04,
      ZONES.mainHall.maxZ + 0.04,
      ZONES.eastWing.maxZ + 0.04,
      streetY,
      plinthTopY,
      stoneTex,
      { color: 0x9fb5cb, wetness: 0.58, sideMaterial: materials.stonePlinthSide, castShadow: true }
    ),
    // Molded cornice caps on exposed East Wing plinth faces (West courtyard, South forecourt, East alley)
    createBoxMesh(
      'EastWingPlinthCorniceW',
      0.10,
      0.048,
      4.64,
      materials.stoneStep,
      1.16,
      plinthTopY - 0.022,
      0.74
    ),
    createBoxMesh(
      'EastWingPlinthCorniceS',
      3.74,
      0.048,
      0.10,
      materials.stoneStep,
      3.01,
      plinthTopY - 0.022,
      3.05
    ),
    createBoxMesh(
      'EastWingPlinthCorniceE',
      0.10,
      0.048,
      8.94,
      materials.stoneStep,
      4.86,
      plinthTopY - 0.022,
      -1.40
    ),
    // East alley drip apron (散水) at street level along East Wing
    createBoxMesh(
      'EastWingAlleyApron',
      0.24,
      0.032,
      8.96,
      materials.stoneCurb,
      4.96,
      streetY + 0.016,
      -1.40,
      { castShadow: false, receiveShadow: true }
    )
  );

  // East Wing courtyard steps (Z in [-0.72, 0.32], stepping from Y=0.14 up to Y=0.356)
  plinthGroup.add(
    createBoxMesh(
      'EastWingCourtStepLower',
      0.38,
      0.11,
      1.04,
      materials.stoneStep,
      0.99,
      courtyardY + 0.055,
      -0.20
    ),
    createBoxMesh(
      'EastWingCourtStepUpper',
      0.20,
      plinthTopY - courtyardY,
      1.02,
      materials.stoneStep,
      1.08,
      courtyardY + (plinthTopY - courtyardY) * 0.5,
      -0.20
    ),
    // East Wing south shopfront steps (Z in [3.04, 3.44], X in [2.25, 3.55])
    createBoxMesh(
      'EastWingShopStepLower',
      1.32,
      0.11,
      0.40,
      materials.stoneStep,
      2.90,
      courtyardY + 0.055,
      3.24
    ),
    createBoxMesh(
      'EastWingShopStepUpper',
      1.28,
      plinthTopY - courtyardY,
      0.22,
      materials.stoneStep,
      2.90,
      courtyardY + (plinthTopY - courtyardY) * 0.5,
      3.15
    )
  );

  addEdgeOutline(curbAndAccentGroup, { threshold: 28, color: PALETTE.outlineInk, opacity: 0.62 });
  addEdgeOutline(plinthGroup, { threshold: 28, color: PALETTE.outlineInk, opacity: 0.72 });

  pavingGroup.add(curbAndAccentGroup, plinthGroup);
  return pavingGroup;
}

/**
 * Builds the recessed street & courtyard open drainage channels, instanced grate bars,
 * animated flowing water surfaces, and the detailed cast-iron manhole cover.
 */
function buildDrainageAndManhole(materials) {
  const drainGroup = new THREE.Group();
  drainGroup.name = 'DrainageAndManhole';

  const streamMaterials = [];
  const grateTransforms = [];

  const streetY = ELEVATIONS.street; // 0.0
  const gutterBottomY = ELEVATIONS.gutterBottom; // -0.05
  const gutterWaterY = ELEVATIONS.gutterWater; // -0.02
  const gutterZ = ANCHORS.gutterZ; // 4.68
  const channelW = 0.24;

  // Helper for horizontal east-west street gutter segments
  const addStreetGutterSegment = (name, minX, maxX) => {
    const segGroup = new THREE.Group();
    segGroup.name = name;
    const len = maxX - minX;
    const cx = (minX + maxX) * 0.5;
    const wallH = streetY - gutterBottomY; // 0.05
    const wallY = gutterBottomY + wallH * 0.5;

    // Dark wet stone channel bottom & side walls
    segGroup.add(
      createBoxMesh(`${name}_Bottom`, len, 0.02, channelW, materials.stoneDark, cx, gutterBottomY - 0.01, gutterZ, {
        castShadow: false,
        receiveShadow: true,
        noOutline: true,
      }),
      createBoxMesh(`${name}_WallN`, len, wallH, 0.024, materials.stoneDark, cx, wallY, gutterZ - channelW * 0.5 + 0.012, {
        castShadow: false,
        receiveShadow: true,
      }),
      createBoxMesh(`${name}_WallS`, len, wallH, 0.024, materials.stoneDark, cx, wallY, gutterZ + channelW * 0.5 - 0.012, {
        castShadow: false,
        receiveShadow: true,
      }),
      // Longitudinal iron grate support rails
      createBoxMesh(`${name}_RailN`, len, 0.012, 0.018, materials.castIron, cx, streetY - 0.006, gutterZ - channelW * 0.5 + 0.032, {
        castShadow: false,
        receiveShadow: true,
      }),
      createBoxMesh(`${name}_RailS`, len, 0.012, 0.018, materials.castIron, cx, streetY - 0.006, gutterZ + channelW * 0.5 - 0.032, {
        castShadow: false,
        receiveShadow: true,
      })
    );

    // Flowing water ribbon inside gutter (Y = -0.02)
    const waterMat = createWaterRippleMaterial({
      color: 0x123349,
      glowColor: 0x5be3ff,
      opacity: 0.88,
      flowSpeed: 0.58,
      isStream: true,
    });
    streamMaterials.push(waterMat);

    const waterGeo = new THREE.PlaneGeometry(len - 0.02, channelW - 0.048);
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.name = `${name}_Water`;
    waterMesh.rotation.x = -Math.PI / 2;
    waterMesh.position.set(cx, gutterWaterY, gutterZ);
    waterMesh.layers.set(RENDER_LAYERS.SOLID);
    waterMesh.userData.noOutline = true;
    waterMesh.renderOrder = 2;
    segGroup.add(waterMesh);

    // Populate transverse grate slat transforms along X
    const barSpacing = 0.085;
    const barCount = Math.floor((len - 0.08) / barSpacing);
    const startX = minX + 0.04 + ((len - 0.08) - barCount * barSpacing) * 0.5;
    for (let i = 0; i <= barCount; i++) {
      const bx = startX + i * barSpacing;
      grateTransforms.push({
        pos: [bx, streetY - 0.004, gutterZ],
        rotY: 0,
        scale: [0.022, 0.010, channelW - 0.056],
      });
    }

    drainGroup.add(segGroup);
  };

  // South street open gutter runs (west and east of gatehouse steps)
  addStreetGutterSegment('SouthGutterWest', -6.35, -1.45);
  addStreetGutterSegment('SouthGutterEast', 1.65, 3.35);

  // Helper for north-south courtyard interior gutter along East Wing edge (X in [0.96, 1.16])
  const courtyardY = ELEVATIONS.courtyard; // 0.14
  const courtGutterX = 1.06;
  const courtGutterW = 0.20;
  const courtGutterBottomY = 0.068;
  const courtGutterWaterY = 0.106;

  const addCourtyardGutterSegment = (name, minZ, maxZ) => {
    const segGroup = new THREE.Group();
    segGroup.name = name;
    const len = maxZ - minZ;
    const cz = (minZ + maxZ) * 0.5;
    const wallH = courtyardY - courtGutterBottomY;
    const wallY = courtGutterBottomY + wallH * 0.5;

    segGroup.add(
      createBoxMesh(`${name}_Bottom`, courtGutterW, 0.02, len, materials.stoneDark, courtGutterX, courtGutterBottomY - 0.01, cz, {
        castShadow: false,
        receiveShadow: true,
        noOutline: true,
      }),
      createBoxMesh(`${name}_WallW`, 0.022, wallH, len, materials.stoneDark, courtGutterX - courtGutterW * 0.5 + 0.011, wallY, cz, {
        castShadow: false,
        receiveShadow: true,
      }),
      createBoxMesh(`${name}_WallE`, 0.022, wallH, len, materials.stoneDark, courtGutterX + courtGutterW * 0.5 - 0.011, wallY, cz, {
        castShadow: false,
        receiveShadow: true,
      }),
      createBoxMesh(`${name}_RailW`, 0.016, 0.011, len, materials.castIron, courtGutterX - courtGutterW * 0.5 + 0.028, courtyardY - 0.008, cz, {
        castShadow: false,
        receiveShadow: true,
      }),
      createBoxMesh(`${name}_RailE`, 0.016, 0.011, len, materials.castIron, courtGutterX + courtGutterW * 0.5 - 0.028, courtyardY - 0.008, cz, {
        castShadow: false,
        receiveShadow: true,
      })
    );

    // Flowing water surface rotated so stream flows southward (+Z)
    const waterMat = createWaterRippleMaterial({
      color: 0x153b54,
      glowColor: 0x62e6ff,
      opacity: 0.86,
      flowSpeed: 0.44,
      isStream: true,
    });
    streamMaterials.push(waterMat);

    const waterGeo = new THREE.PlaneGeometry(len - 0.02, courtGutterW - 0.044);
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.name = `${name}_Water`;
    waterMesh.rotation.order = 'YXZ';
    waterMesh.rotation.x = -Math.PI / 2;
    waterMesh.rotation.y = -Math.PI / 2;
    waterMesh.position.set(courtGutterX, courtGutterWaterY, cz);
    waterMesh.layers.set(RENDER_LAYERS.SOLID);
    waterMesh.userData.noOutline = true;
    waterMesh.renderOrder = 2;
    segGroup.add(waterMesh);

    const barSpacing = 0.088;
    const barCount = Math.floor((len - 0.06) / barSpacing);
    const startZ = minZ + 0.03 + ((len - 0.06) - barCount * barSpacing) * 0.5;
    for (let i = 0; i <= barCount; i++) {
      const bz = startZ + i * barSpacing;
      grateTransforms.push({
        pos: [courtGutterX, courtyardY - 0.006, bz],
        rotY: Math.PI / 2,
        scale: [0.020, 0.009, courtGutterW - 0.05],
      });
    }

    drainGroup.add(segGroup);
  };

  addCourtyardGutterSegment('CourtyardGutterNorth', -1.56, -0.76);
  addCourtyardGutterSegment('CourtyardGutterSouth', 0.36, 3.88);

  // Build single InstancedMesh for all grate slats
  const unitBarGeo = new THREE.BoxGeometry(1, 1, 1);
  const grateInstanced = new THREE.InstancedMesh(
    unitBarGeo,
    materials.castIron,
    grateTransforms.length
  );
  grateInstanced.name = 'DrainageGrateBarsInstanced';
  grateInstanced.castShadow = false;
  grateInstanced.receiveShadow = true;
  grateInstanced.layers.set(RENDER_LAYERS.SOLID);
  grateInstanced.userData.noOutline = true;

  const dummy = new THREE.Object3D();
  grateTransforms.forEach((tr, i) => {
    dummy.position.set(tr.pos[0], tr.pos[1], tr.pos[2]);
    dummy.rotation.set(0, tr.rotY, 0);
    dummy.scale.set(tr.scale[0], tr.scale[1], tr.scale[2]);
    dummy.updateMatrix();
    grateInstanced.setMatrixAt(i, dummy.matrix);
  });
  grateInstanced.instanceMatrix.needsUpdate = true;
  drainGroup.add(grateInstanced);

  // --- Cast-iron manhole cover at ANCHORS.manholeCover (3.1, 0.008, 6.15) ---
  const mhGroup = new THREE.Group();
  mhGroup.name = 'StreetManholeCover';
  mhGroup.position.set(ANCHORS.manholeCover.x, ELEVATIONS.street, ANCHORS.manholeCover.z);

  // Outer beveled collar ring (sits proud of streetReflect = 0.003)
  const collarGeo = new THREE.CylinderGeometry(0.40, 0.43, 0.016, 28);
  const collarMesh = new THREE.Mesh(collarGeo, materials.stoneDark);
  collarMesh.name = 'ManholeOuterCollar';
  collarMesh.position.y = 0.008;
  collarMesh.receiveShadow = true;
  collarMesh.layers.set(RENDER_LAYERS.SOLID);
  mhGroup.add(collarMesh);

  // Main cast-iron lid disc
  const lidGeo = new THREE.CylinderGeometry(0.34, 0.345, 0.014, 28);
  const lidMesh = new THREE.Mesh(lidGeo, materials.castIronWet);
  lidMesh.name = 'ManholeCastIronLid';
  lidMesh.position.y = 0.013;
  lidMesh.castShadow = true;
  lidMesh.receiveShadow = true;
  lidMesh.layers.set(RENDER_LAYERS.SOLID);
  mhGroup.add(lidMesh);

  // Concentric raised relief rings on lid
  [0.29, 0.19, 0.09].forEach((radius, idx) => {
    const ringGeo = new THREE.TorusGeometry(radius, 0.008, 6, 28);
    const ringMesh = new THREE.Mesh(ringGeo, materials.castIronHighlight);
    ringMesh.name = `ManholeRing_${idx}`;
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = 0.021;
    ringMesh.layers.set(RENDER_LAYERS.SOLID);
    ringMesh.userData.noOutline = true;
    mhGroup.add(ringMesh);
  });

  // 8 radial cast-iron ribs
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const rib = createBoxMesh(
      `ManholeRib_${i}`,
      0.19,
      0.006,
      0.016,
      materials.castIronHighlight,
      Math.cos(angle) * 0.19,
      0.021,
      Math.sin(angle) * 0.19,
      { castShadow: false, receiveShadow: true, noOutline: true }
    );
    rib.rotation.y = -angle;
    mhGroup.add(rib);
  }

  // Two recessed vent/lift keyholes
  [-0.14, 0.14].forEach((offsetX, idx) => {
    mhGroup.add(
      createBoxMesh(
        `ManholeKeyhole_${idx}`,
        0.042,
        0.005,
        0.016,
        materials.baseMetal,
        offsetX,
        0.0215,
        0,
        { castShadow: false, receiveShadow: false, noOutline: true }
      )
    );
  });

  addEdgeOutline(drainGroup, { threshold: 30, color: PALETTE.outlineInk, opacity: 0.64 });
  addEdgeOutline(mhGroup, { threshold: 28, color: PALETTE.outlineInk, opacity: 0.72 });
  drainGroup.add(mhGroup);

  return {
    group: drainGroup,
    streamMaterials,
    grateBarCount: grateTransforms.length,
  };
}

/**
 * Builds an L-shaped local-XY BufferGeometry (facing +Z, rotated -PI/2 around X to face +Y)
 * covering South Street + East Alley with independent normalized [0, 1] UVs on both legs.
 */
function createStreetLReflectorGeometry() {
  // World coordinates -> after rotation.x = -PI/2: local x = worldX, local y = -worldZ
  // Leg 1 (South Street): X in [-7.84, 7.84], Z in [4.82, 7.84] => localY in [-7.84, -4.82]
  // Leg 2 (East Alley):   X in [4.96, 7.84],  Z in [-7.84, 4.82] => localY in [-4.82, 7.84]
  const positions = new Float32Array([
    // Quad 1: South Street
    -7.84, -7.84, 0,
     7.84, -7.84, 0,
     7.84, -4.82, 0,
    -7.84, -4.82, 0,

    // Quad 2: East Alley
     4.96, -4.82, 0,
     7.84, -4.82, 0,
     7.84,  7.84, 0,
     4.96,  7.84, 0,
  ]);

  const normals = new Float32Array([
    0, 0, 1,  0, 0, 1,  0, 0, 1,  0, 0, 1,
    0, 0, 1,  0, 0, 1,  0, 0, 1,  0, 0, 1,
  ]);

  // Normalized [0, 1] UVs for both legs (alley rotated 90 deg so puddles align along alley depth)
  const uvs = new Float32Array([
    // Quad 1: South Street
    0, 0,
    1, 0,
    1, 1,
    0, 1,

    // Quad 2: East Alley
    0, 0,
    0, 1,
    1, 1,
    1, 0,
  ]);

  const indices = [
    0, 1, 2,  0, 2, 3,
    4, 5, 6,  4, 6, 7,
  ];

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeBoundingSphere();
  return geo;
}

/**
 * Builds the two real planar wet-puddle Reflector layers (1024x1024):
 * - Street + East Alley at Y = ELEVATIONS.streetReflect (0.003)
 * - Central Courtyard at Y = ELEVATIONS.courtyardReflect (0.143)
 */
function buildWetReflectors(textures) {
  const reflectorGroup = new THREE.Group();
  reflectorGroup.name = 'WetPuddleReflectors';

  const streetGeo = createStreetLReflectorGeometry();
  const streetReflector = new Reflector(streetGeo, {
    clipBias: 0.003,
    textureWidth: 1024,
    textureHeight: 1024,
    color: 0x809dbb,
    shader: createWetReflectorShader(textures?.streetWetMask || null, {
      rippleStrength: 0.019,
      tint: 0x9ec5e6,
      reflectionOpacity: 0.90,
    }),
  });
  streetReflector.name = 'StreetWetReflector';
  streetReflector.rotation.x = -Math.PI / 2;
  streetReflector.position.set(0, ELEVATIONS.streetReflect, 0);
  streetReflector.material.transparent = true;
  streetReflector.material.depthWrite = false;
  streetReflector.material.polygonOffset = true;
  streetReflector.material.polygonOffsetFactor = -1;
  streetReflector.material.polygonOffsetUnits = -1;
  streetReflector.userData.noOutline = true;
  streetReflector.layers.set(RENDER_LAYERS.SOLID);
  streetReflector.camera.layers.set(RENDER_LAYERS.SOLID);
  streetReflector.renderOrder = 3;

  // Courtyard Reflector covers X in [-6.16, 0.94] (width 7.10), Z in [-1.52, 4.24] (depth 5.76)
  // Stops cleanly west of courtyard gutter (X in [0.96, 1.16])
  const courtyardGeo = new THREE.PlaneGeometry(7.10, 5.76);
  const courtyardReflector = new Reflector(courtyardGeo, {
    clipBias: 0.003,
    textureWidth: 1024,
    textureHeight: 1024,
    color: 0x7e9bb8,
    shader: createWetReflectorShader(textures?.courtyardWetMask || null, {
      rippleStrength: 0.017,
      tint: 0x9ec5e6,
      reflectionOpacity: 0.86,
    }),
  });
  courtyardReflector.name = 'CourtyardWetReflector';
  courtyardReflector.rotation.x = -Math.PI / 2;
  courtyardReflector.position.set(-2.61, ELEVATIONS.courtyardReflect, 1.36);
  courtyardReflector.material.transparent = true;
  courtyardReflector.material.depthWrite = false;
  courtyardReflector.material.polygonOffset = true;
  courtyardReflector.material.polygonOffsetFactor = -1;
  courtyardReflector.material.polygonOffsetUnits = -1;
  courtyardReflector.userData.noOutline = true;
  courtyardReflector.layers.set(RENDER_LAYERS.SOLID);
  courtyardReflector.camera.layers.set(RENDER_LAYERS.SOLID);
  courtyardReflector.renderOrder = 3;

  // Prevent mutual recursive reflection passes between the two planar Reflectors
  const isolateReflectorPair = (primary, secondary) => {
    const origBefore = primary.onBeforeRender;
    const origAfter = primary.onAfterRender;
    let savedVisible = true;
    let hiddenByPrimary = false;

    primary.onBeforeRender = function (renderer, scene, camera, geometry, material, group) {
      savedVisible = secondary.visible;
      secondary.visible = false;
      hiddenByPrimary = true;
      try {
        origBefore.call(this, renderer, scene, camera, geometry, material, group);
      } catch (err) {
        secondary.visible = savedVisible;
        hiddenByPrimary = false;
        throw err;
      }
    };

    primary.onAfterRender = function (renderer, scene, camera, geometry, material, group) {
      if (hiddenByPrimary) {
        secondary.visible = savedVisible;
        hiddenByPrimary = false;
      }
      if (typeof origAfter === 'function') {
        origAfter.call(this, renderer, scene, camera, geometry, material, group);
      }
    };
  };

  isolateReflectorPair(streetReflector, courtyardReflector);
  isolateReflectorPair(courtyardReflector, streetReflector);

  reflectorGroup.add(streetReflector, courtyardReflector);

  return {
    group: reflectorGroup,
    streetReflector,
    courtyardReflector,
  };
}

/**
 * Creates a carved Jiangnan low blue-stone balustrade (低矮青石护栏与石望柱)
 * between two XZ points at baseY.
 */
function createStoneBalustrade(name, x0, z0, x1, z1, baseY, materials, { height = 0.44, bays = 2 } = {}) {
  const railGroup = new THREE.Group();
  railGroup.name = name;

  const dx = x1 - x0;
  const dz = z1 - z0;
  const totalLen = Math.hypot(dx, dz);
  const angle = Math.atan2(dx, dz);

  railGroup.position.set(x0, baseY, z0);
  railGroup.rotation.y = angle;

  // Ground stone sill (地栿)
  railGroup.add(
    createBoxMesh(
      `${name}_Sill`,
      0.14,
      0.06,
      totalLen + 0.06,
      materials.stoneCurb,
      0,
      0.03,
      totalLen * 0.5
    )
  );

  // Carved newel posts (石望柱) along Z in [0, totalLen]
  const postCount = bays + 1;
  const bayLen = totalLen / bays;
  for (let i = 0; i < postCount; i++) {
    const pz = i * bayLen;
    const postH = height + 0.05;
    // Main post shaft
    railGroup.add(
      createBoxMesh(
        `${name}_Post_${i}`,
        0.115,
        postH,
        0.115,
        materials.stoneStep,
        0,
        postH * 0.5,
        pz
      ),
      // Stepped collar cap
      createBoxMesh(
        `${name}_PostCollar_${i}`,
        0.145,
        0.032,
        0.145,
        materials.stoneLight,
        0,
        postH + 0.016,
        pz
      ),
      // Sculpted lotus/cloud finial top (望柱头)
      createBoxMesh(
        `${name}_PostFinial_${i}`,
        0.095,
        0.055,
        0.095,
        materials.stoneStep,
        0,
        postH + 0.058,
        pz
      )
    );
  }

  // Rails and carved panels between posts
  for (let b = 0; b < bays; b++) {
    const zMid = (b + 0.5) * bayLen;
    const clearLen = bayLen - 0.115;
    // Top handrail beam (寻杖)
    railGroup.add(
      createBoxMesh(
        `${name}_TopRail_${b}`,
        0.088,
        0.052,
        clearLen + 0.02,
        materials.stoneLight,
        0,
        height - 0.026,
        zMid
      ),
      // Recessed stone slab panel (栏板)
      createBoxMesh(
        `${name}_Panel_${b}`,
        0.048,
        height - 0.14,
        clearLen,
        materials.stoneMid,
        0,
        0.06 + (height - 0.14) * 0.5,
        zMid
      ),
      // Shallow carved center medallion relief on both sides
      createBoxMesh(
        `${name}_PanelRelief_${b}`,
        0.068,
        (height - 0.14) * 0.52,
        clearLen * 0.56,
        materials.stoneStep,
        0,
        0.06 + (height - 0.14) * 0.5,
        zMid
      )
    );
  }

  addEdgeOutline(railGroup, { threshold: 28, color: PALETTE.outlineInk, opacity: 0.72 });
  return railGroup;
}

/**
 * Builds the courtyard carved blue-stone water basin at ANCHORS.stoneBasin (0.3, 0.14, 1.5)
 * with mossy stepped base, shallow relief panels, water surface at Y = 0.56 matching
 * EAVE_DRIP_POINTS[0], and 3 expanding luminous concentric ripple rings.
 */
function buildStoneBasinAndBalustrades(materials) {
  const featuresGroup = new THREE.Group();
  featuresGroup.name = 'StoneBasinAndBalustrades';

  const basinAnchor = ANCHORS.stoneBasin; // { x: 0.3, y: 0.14, z: 1.5 }
  const dripTarget = EAVE_DRIP_POINTS.find((pt) => pt.target === 'stoneBasin') || EAVE_DRIP_POINTS[0];
  const waterWorldY = dripTarget ? dripTarget.targetY : 0.56; // 0.56
  const baseY = basinAnchor.y; // 0.14
  const localWaterY = waterWorldY - baseY; // 0.42
  const localRimTopY = 0.48; // world Y = 0.62

  const basinGroup = new THREE.Group();
  basinGroup.name = 'CourtyardStoneBasin';
  basinGroup.position.set(basinAnchor.x, baseY, basinAnchor.z);

  const outerW = 1.12; // X in [-0.26, +0.86]
  const outerD = 0.98; // Z in [1.01, 1.99]
  const wallT = 0.11;
  const innerW = outerW - wallT * 2; // 0.90
  const innerD = outerD - wallT * 2; // 0.76

  // 1. Stepped carved plinth base (须弥座): local Y in [0.00, 0.10]
  basinGroup.add(
    createBoxMesh('BasinFootLower', outerW + 0.10, 0.048, outerD + 0.10, materials.stoneDark, 0, 0.024, 0),
    createBoxMesh('BasinFootWaist', outerW - 0.06, 0.032, outerD - 0.06, materials.stoneCurb, 0, 0.064, 0),
    createBoxMesh('BasinFootUpper', outerW + 0.03, 0.024, outerD + 0.03, materials.stoneMid, 0, 0.092, 0)
  );

  // Subtle damp moss accents tucked around the stepped base corners
  const mossPatches = [
    [-outerW * 0.46, 0.022, outerD * 0.46, 0.24, 0.042, 0.18],
    [outerW * 0.44, 0.020, outerD * 0.44, 0.22, 0.036, 0.16],
    [-outerW * 0.45, 0.020, -outerD * 0.45, 0.20, 0.038, 0.16],
    [outerW * 0.45, 0.022, -outerD * 0.44, 0.22, 0.040, 0.18],
    [0.08, 0.018, outerD * 0.51, 0.26, 0.030, 0.09],
  ];
  mossPatches.forEach(([mx, my, mz, mw, mh, md], idx) => {
    basinGroup.add(
      createBoxMesh(`BasinMoss_${idx}`, mw, mh, md, materials.moss, mx, my, mz, {
        castShadow: false,
        receiveShadow: true,
        noOutline: true,
      })
    );
  });

  // 2. Darkened wet interior bottom slab: local Y in [0.10, 0.15]
  basinGroup.add(
    createBoxMesh('BasinInnerFloor', innerW + 0.02, 0.05, innerD + 0.02, materials.stoneDark, 0, 0.125, 0, {
      castShadow: false,
      receiveShadow: true,
      noOutline: true,
    })
  );

  // 3. Four hollow masonry walls: local Y in [0.10, 0.44] (world Y in [0.24, 0.58])
  const wallH = 0.34;
  const wallCenterY = 0.10 + wallH * 0.5;
  basinGroup.add(
    createBoxMesh('BasinWallNorth', outerW, wallH, wallT, materials.stoneMid, 0, wallCenterY, -(outerD - wallT) * 0.5),
    createBoxMesh('BasinWallSouth', outerW, wallH, wallT, materials.stoneMid, 0, wallCenterY, (outerD - wallT) * 0.5),
    createBoxMesh('BasinWallWest', wallT, wallH, innerD, materials.stoneMid, -(outerW - wallT) * 0.5, wallCenterY, 0),
    createBoxMesh('BasinWallEast', wallT, wallH, innerD, materials.stoneMid, (outerW - wallT) * 0.5, wallCenterY, 0)
  );

  // 4. Shallow relief border frames & decorative cloud-fret bosses on all 4 outer faces
  const reliefThick = 0.022;
  const addReliefOnZFace = (label, zPos, sign) => {
    const faceZ = zPos + sign * (reliefThick * 0.5);
    basinGroup.add(
      // Outer recessed border frame strips
      createBoxMesh(`${label}_TopBar`, outerW - 0.16, 0.032, reliefThick, materials.stoneLight, 0, 0.40, faceZ),
      createBoxMesh(`${label}_BotBar`, outerW - 0.16, 0.032, reliefThick, materials.stoneLight, 0, 0.14, faceZ),
      createBoxMesh(`${label}_LeftBar`, 0.036, 0.24, reliefThick, materials.stoneLight, -(outerW * 0.5 - 0.10), 0.27, faceZ),
      createBoxMesh(`${label}_RightBar`, 0.036, 0.24, reliefThick, materials.stoneLight, outerW * 0.5 - 0.10, 0.27, faceZ),
      // Central carved motif bar
      createBoxMesh(`${label}_CenterMotif`, outerW * 0.44, 0.11, reliefThick * 1.1, materials.stoneStep, 0, 0.27, faceZ)
    );
  };
  addReliefOnZFace('BasinReliefS', outerD * 0.5, 1);
  addReliefOnZFace('BasinReliefN', -outerD * 0.5, -1);

  const addReliefOnXFace = (label, xPos, sign) => {
    const faceX = xPos + sign * (reliefThick * 0.5);
    basinGroup.add(
      createBoxMesh(`${label}_TopBar`, reliefThick, 0.032, outerD - 0.16, materials.stoneLight, faceX, 0.40, 0),
      createBoxMesh(`${label}_BotBar`, reliefThick, 0.032, outerD - 0.16, materials.stoneLight, faceX, 0.14, 0),
      createBoxMesh(`${label}_FrontBar`, reliefThick, 0.24, 0.036, materials.stoneLight, faceX, 0.27, outerD * 0.5 - 0.10),
      createBoxMesh(`${label}_BackBar`, reliefThick, 0.24, 0.036, materials.stoneLight, faceX, 0.27, -(outerD * 0.5 - 0.10)),
      createBoxMesh(`${label}_CenterMotif`, reliefThick * 1.1, 0.11, outerD * 0.44, materials.stoneStep, faceX, 0.27, 0)
    );
  };
  addReliefOnXFace('BasinReliefE', outerW * 0.5, 1);
  addReliefOnXFace('BasinReliefW', -outerW * 0.5, -1);

  // 5. Moulded flared top coping rim: local Y in [0.44, 0.48] (world top Y = 0.62)
  const rimH = 0.04;
  const rimY = localRimTopY - rimH * 0.5;
  const rimOverhang = 0.03;
  const rimOuterW = outerW + rimOverhang * 2;
  const rimOuterD = outerD + rimOverhang * 2;
  const rimBarT = wallT + rimOverhang + 0.01;

  basinGroup.add(
    createBoxMesh('BasinRimNorth', rimOuterW, rimH, rimBarT, materials.stoneLight, 0, rimY, -(rimOuterD - rimBarT) * 0.5),
    createBoxMesh('BasinRimSouth', rimOuterW, rimH, rimBarT, materials.stoneLight, 0, rimY, (rimOuterD - rimBarT) * 0.5),
    createBoxMesh('BasinRimWest', rimBarT, rimH, innerD - 0.02, materials.stoneLight, -(rimOuterW - rimBarT) * 0.5, rimY, 0),
    createBoxMesh('BasinRimEast', rimBarT, rimH, innerD - 0.02, materials.stoneLight, (rimOuterW - rimBarT) * 0.5, rimY, 0)
  );

  // Apply crisp anime edge outlines to solid basin stonework before adding water & ripples
  addEdgeOutline(basinGroup, { threshold: 28, color: PALETTE.outlineInk, opacity: 0.76 });

  // 6. Basin water surface at exact world Y = 0.56 (local Y = 0.42)
  const basinWaterMat = createWaterRippleMaterial({
    color: 0x153d56,
    glowColor: 0x6aeaff,
    opacity: 0.87,
    flowSpeed: 0.35,
    isStream: false,
  });
  const basinWaterGeo = new THREE.PlaneGeometry(innerW, innerD);
  const basinWaterMesh = new THREE.Mesh(basinWaterGeo, basinWaterMat);
  basinWaterMesh.name = 'StoneBasinWaterSurface';
  basinWaterMesh.rotation.x = -Math.PI / 2;
  basinWaterMesh.position.set(0, localWaterY, 0);
  basinWaterMesh.layers.set(RENDER_LAYERS.SOLID);
  basinWaterMesh.userData.noOutline = true;
  basinWaterMesh.renderOrder = 3;
  basinGroup.add(basinWaterMesh);

  // 7. Three pulsing luminous concentric drip ripple rings (userData.noOutline = true)
  const rippleRings = [];
  const ringCount = 3;
  const maxRingRadius = Math.min(innerD * 0.46, dripTarget ? dripTarget.rippleRadius : 0.42);
  for (let i = 0; i < ringCount; i++) {
    const ringGeo = new THREE.RingGeometry(0.84, 1.0, 36);
    const ringMat = new THREE.MeshBasicMaterial({
      color: i === 0 ? 0xbef7ff : 0x5be6ff,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.name = `BasinRippleRing_${i}`;
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.set(0, localWaterY + 0.004 + i * 0.001, 0);
    ringMesh.layers.set(RENDER_LAYERS.SOLID);
    ringMesh.userData.noOutline = true;
    ringMesh.renderOrder = 4;
    basinGroup.add(ringMesh);
    rippleRings.push({
      mesh: ringMesh,
      material: ringMat,
      phaseOffset: i / ringCount,
      maxRadius: maxRingRadius,
    });
  }

  // Subtle center drip splash crown dot at impact point
  const splashGeo = new THREE.CircleGeometry(0.032, 16);
  const splashMat = new THREE.MeshBasicMaterial({
    color: 0xdffbff,
    transparent: true,
    opacity: 0.75,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const splashMesh = new THREE.Mesh(splashGeo, splashMat);
  splashMesh.name = 'BasinDripSplashGlint';
  splashMesh.rotation.x = -Math.PI / 2;
  splashMesh.position.set(0, localWaterY + 0.007, 0);
  splashMesh.layers.set(RENDER_LAYERS.SOLID);
  splashMesh.userData.noOutline = true;
  splashMesh.renderOrder = 5;
  basinGroup.add(splashMesh);

  featuresGroup.add(basinGroup);

  // 8. Low Jiangnan carved blue-stone balustrades & newel posts (低矮青石护栏与石望柱)
  // Courtyard SE corner rail beside drainage channel & gatehouse return
  const courtCornerRail = createStoneBalustrade(
    'CourtyardSEBalustrade',
    1.24,
    3.12,
    1.24,
    4.02,
    ELEVATIONS.courtyard,
    materials,
    { height: 0.44, bays: 2 }
  );

  // East forecourt rail guarding elevation drop into East Cyber Alley
  const forecourtAlleyRail = createStoneBalustrade(
    'EastForecourtBalustrade',
    4.74,
    3.18,
    4.74,
    4.22,
    ELEVATIONS.courtyard,
    materials,
    { height: 0.44, bays: 2 }
  );

  featuresGroup.add(courtCornerRail, forecourtAlleyRail);

  return {
    group: featuresGroup,
    basinWaterMat,
    rippleRings,
    splashMesh,
    splashMat,
    basinInfo: {
      anchor: { ...basinAnchor },
      rimTopY: baseY + localRimTopY,
      waterY: waterWorldY,
      dripTargetId: dripTarget ? dripTarget.id : 'basin_center',
    },
  };
}

/**
 * Creates the complete diorama base, wet stone street/courtyard paving,
 * drainage channels with flowing water, cast-iron manhole cover,
 * dual real-time Reflector puddle layers, carved courtyard stone water basin,
 * and low Jiangnan stone balustrades.
 */
export function createBaseAndWater({ textures } = {}) {
  const group = new THREE.Group();
  group.name = 'BaseAndWater';

  const materials = {
    baseMetal: createToonMaterial({
      color: 0x282124,
      shadeColor: 0x151118,
      shadeStrength: 0.7,
      wetness: 0.28,
      wetSpecColor: PALETTE.wetSpecWarm,
      roughness: 0.42,
    }),
    baseReveal: createToonMaterial({
      color: 0x1e222b,
      shadeColor: 0x10151f,
      shadeStrength: 0.72,
      wetness: 0.22,
      roughness: 0.55,
    }),
    copperTrim: createToonMaterial({
      color: PALETTE.copperTrim,
      shadeColor: PALETTE.warmShade,
      shadeStrength: 0.58,
      wetness: 0.52,
      wetSpecColor: PALETTE.wetSpecWarm,
      roughness: 0.30,
    }),
    copperTrimBright: createToonMaterial({
      color: 0xd18a57,
      shadeColor: PALETTE.warmShade,
      shadeStrength: 0.48,
      wetness: 0.58,
      wetSpecColor: PALETTE.wetSpecWarm,
      roughness: 0.25,
    }),
    stoneDark: createToonMaterial({
      color: PALETTE.wetStoneDark,
      shadeColor: PALETTE.coolShade,
      shadeStrength: 0.68,
      wetness: 0.64,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.42,
    }),
    stoneTrim: createToonMaterial({
      color: 0x334153,
      shadeColor: PALETTE.coolShade,
      shadeStrength: 0.64,
      wetness: 0.56,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.44,
    }),
    stoneMid: createToonMaterial({
      color: PALETTE.wetStone,
      shadeColor: PALETTE.coolShade,
      shadeStrength: 0.62,
      wetness: 0.62,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.40,
    }),
    stoneCurb: createToonMaterial({
      color: 0x455568,
      shadeColor: PALETTE.coolShade,
      shadeStrength: 0.60,
      wetness: 0.60,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.38,
    }),
    stoneLight: createToonMaterial({
      color: PALETTE.wetStoneLight,
      shadeColor: PALETTE.coolShade,
      shadeStrength: 0.56,
      wetness: 0.66,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.35,
    }),
    stoneStep: createToonMaterial({
      color: 0x5c6e82,
      shadeColor: PALETTE.coolShade,
      shadeStrength: 0.55,
      wetness: 0.64,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.36,
    }),
    stonePlinthSide: createToonMaterial({
      color: 0x4b5b6e,
      map: cloneTiledTexture(textures?.greyBrick || null, 2.5, 0.6),
      shadeColor: PALETTE.coolShade,
      shadeStrength: 0.62,
      wetness: 0.55,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.46,
    }),
    castIron: createToonMaterial({
      color: 0x26313e,
      shadeColor: 0x111926,
      shadeStrength: 0.72,
      wetness: 0.62,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.36,
    }),
    castIronWet: createToonMaterial({
      color: 0x2f3d4d,
      shadeColor: 0x131d2c,
      shadeStrength: 0.68,
      wetness: 0.76,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.28,
    }),
    castIronHighlight: createToonMaterial({
      color: 0x44566a,
      shadeColor: 0x182536,
      shadeStrength: 0.60,
      wetness: 0.78,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.24,
    }),
    moss: createToonMaterial({
      color: PALETTE.pineNeedle,
      shadeColor: PALETTE.foliageShade,
      shadeStrength: 0.66,
      wetness: 0.48,
      wetSpecColor: PALETTE.wetSpecCool,
      roughness: 0.62,
    }),
  };

  const basePlinthGroup = buildDioramaBase(materials);
  const pavingGroup = buildPavingAndPlinths(materials, textures);
  const drainage = buildDrainageAndManhole(materials);
  const reflectors = buildWetReflectors(textures);
  const basinAndRails = buildStoneBasinAndBalustrades(materials);

  group.add(
    basePlinthGroup,
    pavingGroup,
    drainage.group,
    reflectors.group,
    basinAndRails.group
  );

  // Cadence synchronized with courtyard roof eave drops landing in stone basin
  const RIPPLE_PERIOD_SEC = 1.85;

  function update(elapsed, _delta) {
    const t = Number.isFinite(elapsed) ? elapsed : 0;

    // 1. Update planar Reflector raindrop ripple uniforms
    if (reflectors.streetReflector.material?.uniforms?.uTime) {
      reflectors.streetReflector.material.uniforms.uTime.value = t;
    }
    if (reflectors.courtyardReflector.material?.uniforms?.uTime) {
      reflectors.courtyardReflector.material.uniforms.uTime.value = t;
    }

    // 2. Update flowing gutter water & basin water shaders
    for (let i = 0; i < drainage.streamMaterials.length; i++) {
      drainage.streamMaterials[i].uniforms.uTime.value = t;
    }
    basinAndRails.basinWaterMat.uniforms.uTime.value = t;

    // 3. Drive pulsing concentric ripple rings & splash crown on stone basin surface
    for (let i = 0; i < basinAndRails.rippleRings.length; i++) {
      const item = basinAndRails.rippleRings[i];
      const phase = ((t / RIPPLE_PERIOD_SEC) + item.phaseOffset) % 1;
      const eased = 1 - Math.pow(1 - phase, 2.1);
      const radius = 0.035 + eased * (item.maxRadius - 0.035);
      item.mesh.scale.set(radius, radius, 1);

      const fadeIn = Math.min(1, phase / 0.09);
      const fadeOut = Math.pow(Math.max(0, 1 - phase), 1.55);
      item.material.opacity = fadeIn * fadeOut * 0.82;
    }

    // Periodic center drip splash pulse (aligns with ring 0 birth at phase ~ 0)
    const splashPhase = (t / RIPPLE_PERIOD_SEC) % 1;
    const splashPulse = Math.exp(-splashPhase * 14.0);
    const splashScale = 0.65 + splashPulse * 1.15;
    basinAndRails.splashMesh.scale.set(splashScale, splashScale, 1);
    basinAndRails.splashMat.opacity = 0.16 + splashPulse * 0.72;
  }

  // Initialize dynamic uniforms & ring scales at t = 0
  update(0, 0);

  let meshCount = 0;
  let outlineCount = 0;
  group.traverse((child) => {
    if (child.isMesh) meshCount += 1;
    if (child.userData?.isOutline) outlineCount += 1;
  });

  const diagnostics = {
    module: 'baseAndWater',
    baseBounds: {
      minX: BASE.minX,
      maxX: BASE.maxX,
      minZ: BASE.minZ,
      maxZ: BASE.maxZ,
      bottomY: BASE.bottomY,
      topY: ELEVATIONS.street,
      copperTrimY: BASE.copperTrimY,
    },
    reflectors: {
      street: {
        y: ELEVATIONS.streetReflect,
        resolution: 1024,
        cameraLayer: RENDER_LAYERS.SOLID,
      },
      courtyard: {
        y: ELEVATIONS.courtyardReflect,
        resolution: 1024,
        cameraLayer: RENDER_LAYERS.SOLID,
      },
    },
    waterSurfaces: {
      streamCount: drainage.streamMaterials.length,
      basinRipples: basinAndRails.rippleRings.length,
      grateBarCount: drainage.grateBarCount,
    },
    basin: basinAndRails.basinInfo,
    manholeCover: { ...ANCHORS.manholeCover },
    meshCount,
    outlineCount,
  };

  return { group, update, diagnostics };
}
