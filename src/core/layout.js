/**
 * Global spatial coordinates, elevations, zone bounds, anchor points,
 * anime rain-night color palette, camera presets, and render layers
 * for the "Neon Rain Courtyard" (听雨茶寮) diorama.
 */

export const RENDER_LAYERS = Object.freeze({
  SOLID: 0,
  RAIN: 1,
});

export const BASE = Object.freeze({
  size: 16.0,
  halfSize: 8.0,
  minX: -8.0,
  maxX: 8.0,
  minZ: -8.0,
  maxZ: 8.0,
  bottomY: -0.55,
  height: 0.55,
  copperTrimY: -0.43,
  copperTrimHeight: 0.04,
});

export const ELEVATIONS = Object.freeze({
  baseBottom: -0.55,
  copperTrim: -0.43,
  gutterBottom: -0.05,
  gutterWater: -0.02,
  street: 0.0,
  streetReflect: 0.003,
  courtyard: 0.14,
  courtyardReflect: 0.143,
  interiorFloor: 0.36,
});

export const ZONES = Object.freeze({
  // North main building: "听雨茶寮"
  mainHall: Object.freeze({
    minX: -6.4,
    maxX: 1.6,
    minZ: -6.8,
    maxZ: -1.6,
    width: 8.0,
    depth: 5.2,
    centerX: -2.4,
    centerZ: -4.2,
    floorY: ELEVATIONS.interiorFloor,
    eaveY: 3.18,
    ridgeY: 5.15,
    matouWallMaxY: 5.35,
  }),

  // East wing tea shop
  eastWing: Object.freeze({
    minX: 1.2,
    maxX: 4.8,
    minZ: -5.8,
    maxZ: 3.0,
    width: 3.6,
    depth: 8.8,
    centerX: 3.0,
    centerZ: -1.4,
    floorY: ELEVATIONS.interiorFloor,
    eaveY: 2.96,
    ridgeY: 4.65,
  }),

  // Central raised stone courtyard
  courtyard: Object.freeze({
    minX: -6.2,
    maxX: 1.2,
    minZ: -1.6,
    maxZ: 4.3,
    width: 7.4,
    depth: 5.9,
    centerX: -2.5,
    centerZ: 1.35,
    floorY: ELEVATIONS.courtyard,
    reflectY: ELEVATIONS.courtyardReflect,
  }),

  // South enclosure wall & gatehouse
  southWall: Object.freeze({
    z: 4.4,
    thickness: 0.28,
    westLowWall: Object.freeze({
      minX: -6.4,
      maxX: -1.3,
      width: 5.1,
      height: 1.35,
      baseY: ELEVATIONS.courtyard,
      topY: ELEVATIONS.courtyard + 1.35,
    }),
    gatehouse: Object.freeze({
      minX: -1.3,
      maxX: 1.5,
      width: 2.8,
      centerX: 0.1,
      z: 4.4,
      eaveY: 2.28,
      ridgeY: 3.12,
    }),
  }),

  // South wet stone street
  southStreet: Object.freeze({
    minX: -8.0,
    maxX: 8.0,
    minZ: 4.5,
    maxZ: 8.0,
    width: 16.0,
    depth: 3.5,
    centerX: 0.0,
    centerZ: 6.25,
    floorY: ELEVATIONS.street,
    reflectY: ELEVATIONS.streetReflect,
  }),

  // East turning cyber alley
  eastAlley: Object.freeze({
    minX: 4.9,
    maxX: 8.0,
    minZ: -8.0,
    maxZ: 4.5,
    width: 3.1,
    depth: 12.5,
    centerX: 6.45,
    centerZ: -1.75,
    floorY: ELEVATIONS.street,
    reflectY: ELEVATIONS.streetReflect,
  }),

  // West ancient pine & bamboo strip
  westGarden: Object.freeze({
    minX: -8.0,
    maxX: -6.4,
    minZ: -8.0,
    maxZ: 4.5,
    width: 1.6,
    depth: 12.5,
    centerX: -7.2,
    centerZ: -1.75,
    floorY: ELEVATIONS.street,
  }),
});

export const ANCHORS = Object.freeze({
  stoneBasin: Object.freeze({ x: 0.3, y: ELEVATIONS.courtyard, z: 1.5 }),
  courtyardVat: Object.freeze({ x: -2.6, y: ELEVATIONS.courtyard, z: 2.2 }),
  gatehouseCenter: Object.freeze({ x: 0.1, y: ELEVATIONS.street, z: 4.4 }),
  holoAlleySign: Object.freeze({ x: 2.1, y: 2.65, z: 4.6 }),
  vendingMachine: Object.freeze({ x: 3.9, y: ELEVATIONS.street, z: 4.7 }),
  frontUtilityPole: Object.freeze({ x: 6.05, y: ELEVATIONS.street, z: 5.2 }),
  rearUtilityPole: Object.freeze({ x: 6.15, y: ELEVATIONS.street, z: -4.6 }),
  ancientPine: Object.freeze({ x: -5.6, y: ELEVATIONS.courtyard, z: 2.9 }),

  // Secondary placement anchors aligned with the primary layout
  plaqueTingYu: Object.freeze({ x: -2.4, y: 2.68, z: -1.50 }),
  umbrellaTable: Object.freeze({ x: -4.55, y: ELEVATIONS.courtyard, z: 2.75 }),
  streetBench: Object.freeze({ x: -3.2, y: ELEVATIONS.street, z: 5.05 }),
  manholeCover: Object.freeze({ x: 3.1, y: ELEVATIONS.street + 0.008, z: 6.15 }),
  alleyHoloScreen: Object.freeze({ x: 5.15, y: ELEVATIONS.street, z: 2.45 }),
  gutterZ: 4.68,
});

/**
 * Roof eave drip sources and exact water/stone impact targets.
 * The first two entries land directly inside the stone basin and courtyard ceramic vat.
 */
export const EAVE_DRIP_POINTS = Object.freeze([
  Object.freeze({
    id: 'basin_center',
    x: 0.3,
    startY: 2.92,
    targetY: 0.56,
    z: 1.5,
    target: 'stoneBasin',
    rippleRadius: 0.42,
  }),
  Object.freeze({
    id: 'vat_center',
    x: -2.6,
    startY: 2.75,
    targetY: 0.72,
    z: 2.2,
    target: 'courtyardVat',
    rippleRadius: 0.34,
  }),
  Object.freeze({
    id: 'main_eave_west',
    x: -4.5,
    startY: 3.14,
    targetY: ELEVATIONS.courtyardReflect,
    z: -1.05,
    target: 'courtyard',
    rippleRadius: 0.28,
  }),
  Object.freeze({
    id: 'main_eave_mid',
    x: -2.1,
    startY: 3.14,
    targetY: ELEVATIONS.courtyardReflect,
    z: -1.05,
    target: 'courtyard',
    rippleRadius: 0.3,
  }),
  Object.freeze({
    id: 'main_eave_east',
    x: 0.15,
    startY: 3.14,
    targetY: ELEVATIONS.courtyardReflect,
    z: -1.05,
    target: 'courtyard',
    rippleRadius: 0.28,
  }),
  Object.freeze({
    id: 'east_wing_eave_north',
    x: 0.75,
    startY: 2.94,
    targetY: ELEVATIONS.courtyardReflect,
    z: -0.35,
    target: 'courtyard',
    rippleRadius: 0.26,
  }),
  Object.freeze({
    id: 'gatehouse_eave_west',
    x: -1.15,
    startY: 2.26,
    targetY: ELEVATIONS.streetReflect,
    z: 5.05,
    target: 'street',
    rippleRadius: 0.32,
  }),
  Object.freeze({
    id: 'gatehouse_eave_east',
    x: 1.35,
    startY: 2.26,
    targetY: ELEVATIONS.streetReflect,
    z: 5.05,
    target: 'street',
    rippleRadius: 0.32,
  }),
  Object.freeze({
    id: 'east_wing_alley_eave',
    x: 5.25,
    startY: 2.94,
    targetY: ELEVATIONS.streetReflect,
    z: 1.4,
    target: 'alley',
    rippleRadius: 0.28,
  }),
]);

export const PALETTE = Object.freeze({
  // Backdrop gradient
  bgBottom: '#232A38',
  bgTop: '#343D4E',
  bgBottomHex: 0x232a38,
  bgTopHex: 0x343d4e,

  // Peacock cyan-blue glazed roof tiles
  roofMain: 0x2f7898,
  roofMid: 0x57a8c8,
  roofDeep: 0x13344e,
  roofHighlight: 0x9be0f5,

  // Wet stone & masonry
  wetStone: 0x3a4759,
  wetStoneDark: 0x263140,
  wetStoneLight: 0x526378,
  plasterWall: 0xaebac6,
  plasterDamp: 0x718090,
  greyBrick: 0x4f5c6c,

  // Timber & architectural accents
  warmWood: 0x7a4222,
  darkWood: 0x472413,
  lightWood: 0xa76235,
  copperTrim: 0xb87344,

  // Warm interior & lantern lighting
  warmGold: 0xffa23a,
  warmAmber: 0xffbc63,
  warmCream: 0xffe4b8,
  lanternRed: 0xff5a32,
  lanternGlow: 0xff8145,

  // Cyberpunk neon & holographic accents
  neonCyan: 0x38e8ff,
  neonMagenta: 0xc44dff,
  neonViolet: 0x7b5cff,
  vendingBlue: 0x246ba6,

  // Botanical & prop colors
  pineNeedle: 0x3b6e63,
  pineLight: 0x649c8c,
  bambooGreen: 0x5c8c60,
  umbrellaRed: 0xb85249,
  ceramicVat: 0x6b452d,

  // Cel-shading ink & shadow tint colors
  outlineInk: 0x101726,
  coolShade: 0x1a2b44,
  warmShade: 0x3d2219,
  foliageShade: 0x172d2b,
  wetSpecCool: 0xbcecff,
  wetSpecWarm: 0xffd59e,
});

export const CAMERA_PRESETS = Object.freeze({
  hero: Object.freeze({
    position: [-14.4, 12.2, 21.2],
    target: [0.2, 0.35, 0.9],
    fov: 35,
  }),
  courtyard_tea: Object.freeze({
    position: [-2.35, 2.20, 2.65],
    target: [-3.10, 1.15, -3.60],
    fov: 44,
  }),
  street_corner_cyber: Object.freeze({
    position: [8.6, 4.0, 9.4],
    target: [2.6, 1.6, 2.0],
    fov: 40,
  }),
  alley_depth: Object.freeze({
    position: [9.2, 2.7, -5.2],
    target: [5.4, 1.5, 1.5],
    fov: 42,
  }),
  water_and_eaves: Object.freeze({
    position: [-1.4, 2.2, 6.8],
    target: [0.1, 0.85, 2.5],
    fov: 38,
  }),
  top_audit: Object.freeze({
    position: [0.0, 110.0, 0.01],
    target: [0.0, 0.0, 0.0],
    fov: 9.2,
  }),
});
