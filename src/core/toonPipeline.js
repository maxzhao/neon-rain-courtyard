import * as THREE from 'three';
import { PALETTE } from './layout.js';
import { createToonGradientTexture } from './proceduralTextures.js';

// Shared cached toon gradient textures & outline materials
let cachedGrad3 = null;
let cachedGrad4 = null;
const edgeLineMaterialCache = new Map();
const hullMaterialCache = new Map();

function getSharedGradientMap(steps) {
  if (steps >= 4) {
    if (!cachedGrad4) cachedGrad4 = createToonGradientTexture(4);
    return cachedGrad4;
  }
  if (!cachedGrad3) cachedGrad3 = createToonGradientTexture(3);
  return cachedGrad3;
}

function getEdgeLineMaterial(color, opacity) {
  const c = new THREE.Color(color).getHex();
  const key = `${c}_${opacity.toFixed(3)}`;
  let mat = edgeLineMaterialCache.get(key);
  if (!mat) {
    mat = new THREE.LineBasicMaterial({
      color: c,
      transparent: opacity < 1,
      opacity,
      depthWrite: false,
    });
    edgeLineMaterialCache.set(key, mat);
  }
  return mat;
}

function getHullOutlineMaterial(color) {
  const c = new THREE.Color(color).getHex();
  let mat = hullMaterialCache.get(c);
  if (!mat) {
    mat = new THREE.MeshBasicMaterial({
      color: c,
      side: THREE.BackSide,
      depthWrite: true,
    });
    hullMaterialCache.set(c, mat);
  }
  return mat;
}

function shouldSkipOutline(obj) {
  let cur = obj;
  while (cur) {
    if (cur.userData && (cur.userData.noOutline || cur.userData.isOutline)) {
      return true;
    }
    cur = cur.parent;
  }
  if (obj.isReflector || obj.isLine || obj.isLineSegments || obj.isPoints || obj.isSprite) {
    return true;
  }
  if (!obj.isMesh || obj.isInstancedMesh || !obj.geometry || !obj.geometry.attributes?.position) {
    return true;
  }
  const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
  for (const m of mats) {
    if (!m) continue;
    if (m.isShaderMaterial || m.depthWrite === false || (m.transparent && (m.opacity ?? 1) < 0.92)) {
      return true;
    }
  }
  return false;
}

/**
 * Creates a stylized anime cel-shaded material based on MeshToonMaterial (Three.js r172).
 * Injects warm/cool shadow tinting (preventing dead gray shadows) and stepped wet specular bands
 * via onBeforeCompile with a stable customProgramCacheKey.
 */
export function createToonMaterial({
  color = 0xffffff,
  map = null,
  gradientSteps = 3,
  gradientMap = null,
  shadeColor = PALETTE.coolShade,
  shadeStrength = 0.62,
  wetness = 0.15,
  wetSpecColor = PALETTE.wetSpecCool,
  emissive = 0x000000,
  emissiveMap = null,
  emissiveIntensity = 1.0,
  transparent = false,
  opacity = 1.0,
  side = THREE.FrontSide,
  roughness = 0.55,
  depthWrite = undefined,
  alphaTest = 0,
  polygonOffset = false,
  polygonOffsetFactor = 0,
  polygonOffsetUnits = 0,
} = {}) {
  const matParams = {
    color,
    gradientMap: gradientMap || getSharedGradientMap(gradientSteps),
    emissive,
    emissiveIntensity,
    transparent,
    opacity,
    side,
    depthWrite: depthWrite !== undefined ? depthWrite : !transparent,
    alphaTest,
    polygonOffset,
    polygonOffsetFactor,
    polygonOffsetUnits,
  };

  if (map) matParams.map = map;
  if (emissiveMap) matParams.emissiveMap = emissiveMap;

  const material = new THREE.MeshToonMaterial(matParams);

  const clampedWetness = Math.max(0, Math.min(1, wetness));
  const clampedRoughness = Math.max(0.05, Math.min(1, roughness));
  const specPower = 18.0 + (1.0 - clampedRoughness) * 54.0 + clampedWetness * 34.0;

  const toonUniforms = {
    uShadeColor: { value: new THREE.Color(shadeColor) },
    uShadeStrength: { value: Math.max(0, Math.min(1, shadeStrength)) },
    uWetness: { value: clampedWetness },
    uWetSpecColor: { value: new THREE.Color(wetSpecColor) },
    uSpecPower: { value: specPower },
  };

  material.userData.toonUniforms = toonUniforms;
  material.customProgramCacheKey = () => 'neon-rain-toon-wet-shade-r172-v1';

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uShadeColor = toonUniforms.uShadeColor;
    shader.uniforms.uShadeStrength = toonUniforms.uShadeStrength;
    shader.uniforms.uWetness = toonUniforms.uWetness;
    shader.uniforms.uWetSpecColor = toonUniforms.uWetSpecColor;
    shader.uniforms.uSpecPower = toonUniforms.uSpecPower;

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      /* glsl */ `
      #include <common>
      uniform vec3 uShadeColor;
      uniform float uShadeStrength;
      uniform float uWetness;
      uniform vec3 uWetSpecColor;
      uniform float uSpecPower;
      `
    );

    // Replace Three.js r172 lights_toon_pars_fragment with stepped wet specular addition
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <lights_toon_pars_fragment>',
      /* glsl */ `
      varying vec3 vViewPosition;

      struct ToonMaterial {
        vec3 diffuseColor;
      };

      void RE_Direct_Toon(
        const in IncidentLight directLight,
        const in vec3 geometryPosition,
        const in vec3 geometryNormal,
        const in vec3 geometryViewDir,
        const in vec3 geometryClearcoatNormal,
        const in ToonMaterial material,
        inout ReflectedLight reflectedLight
      ) {
        vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
        reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

        if ( uWetness > 0.001 ) {
          vec3 halfDir = normalize( directLight.direction + geometryViewDir );
          float ndh = max( dot( geometryNormal, halfDir ), 0.0 );
          float specRaw = pow( ndh, uSpecPower );
          float specBand = smoothstep( 0.38, 0.46, specRaw ) * 0.65
                         + smoothstep( 0.78, 0.85, specRaw ) * 0.35;
          reflectedLight.directSpecular += specBand * uWetness * 0.52 * uWetSpecColor * directLight.color;
        }
      }

      void RE_IndirectDiffuse_Toon(
        const in vec3 irradiance,
        const in vec3 geometryPosition,
        const in vec3 geometryNormal,
        const in vec3 geometryViewDir,
        const in vec3 geometryClearcoatNormal,
        const in ToonMaterial material,
        inout ReflectedLight reflectedLight
      ) {
        reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
      }

      #define RE_Direct RE_Direct_Toon
      #define RE_IndirectDiffuse RE_IndirectDiffuse_Toon
      `
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      'vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;',
      /* glsl */ `
      vec3 totalDiffuseToon = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
      float directLuma = dot( reflectedLight.directDiffuse, vec3( 0.299, 0.587, 0.114 ) );
      float shadowMask = 1.0 - smoothstep( 0.03, 0.34, directLuma );
      vec3 tintedShadow = totalDiffuseToon * mix( vec3( 1.0 ), uShadeColor * 1.45, 0.68 )
                        + diffuseColor.rgb * uShadeColor * 0.10;
      vec3 finalDiffuseToon = mix( totalDiffuseToon, tintedShadow, shadowMask * uShadeStrength );

      vec3 toonViewDir = normalize( vViewPosition );
      float wetRimBand = smoothstep( 0.62, 0.80, 1.0 - max( dot( normalize( normal ), toonViewDir ), 0.0 ) );
      vec3 wetRimLight = wetRimBand * uWetness * 0.16 * uWetSpecColor;

      vec3 outgoingLight = finalDiffuseToon + reflectedLight.directSpecular + wetRimLight + totalEmissiveRadiance;
      `
    );
  };

  return material;
}

/**
 * Adds crisp anime EdgesGeometry LineSegments outlines to hard-surface meshes.
 * Automatically skips objects flagged with userData.noOutline, transparent holograms,
 * water surfaces, reflectors, and rain streaks.
 */
export function addEdgeOutline(
  meshOrGroup,
  { threshold = 28, color = PALETTE.outlineInk, opacity = 0.76 } = {}
) {
  const targets = [];
  if (meshOrGroup.isMesh) {
    if (!shouldSkipOutline(meshOrGroup)) targets.push(meshOrGroup);
  } else if (meshOrGroup && typeof meshOrGroup.traverse === 'function') {
    meshOrGroup.traverse((child) => {
      if (child.isMesh && !shouldSkipOutline(child)) {
        targets.push(child);
      }
    });
  }

  const lineMat = getEdgeLineMaterial(color, opacity);
  const created = [];

  for (const mesh of targets) {
    const edgesGeo = new THREE.EdgesGeometry(mesh.geometry, threshold);
    const lines = new THREE.LineSegments(edgesGeo, lineMat);
    lines.name = `${mesh.name || 'mesh'}_edgeOutline`;
    lines.userData.isOutline = true;
    lines.userData.noOutline = true;
    lines.castShadow = false;
    lines.receiveShadow = false;
    lines.renderOrder = 1;
    mesh.add(lines);
    created.push(lines);
  }

  return created;
}

/**
 * Adds inverted BackSide hull outline to organic meshes (pine trunk, ceramic vat,
 * stone lions, umbrella canopy, delivery drone, lanterns).
 */
export function addHullOutline(
  mesh,
  { scale = 1.035, color = PALETTE.outlineInk } = {}
) {
  const targets = [];
  if (mesh && mesh.isMesh) {
    if (!shouldSkipOutline(mesh)) targets.push(mesh);
  } else if (mesh && typeof mesh.traverse === 'function') {
    mesh.traverse((child) => {
      if (child.isMesh && !shouldSkipOutline(child)) {
        targets.push(child);
      }
    });
  }

  const hullMat = getHullOutlineMaterial(color);
  const created = [];

  for (const targetMesh of targets) {
    const hull = new THREE.Mesh(targetMesh.geometry, hullMat);
    hull.name = `${targetMesh.name || 'mesh'}_hullOutline`;
    hull.scale.setScalar(scale);
    hull.userData.isOutline = true;
    hull.userData.noOutline = true;
    hull.castShadow = false;
    hull.receiveShadow = false;
    targetMesh.add(hull);
    created.push(hull);
  }

  return mesh?.isMesh ? created[0] || null : created;
}

/**
 * Cyberpunk holographic ShaderMaterial with scanlines, Fresnel rim glow,
 * periodic horizontal glitch jitter, and gentle luminous breathing.
 */
export function createHologramMaterial({
  map = null,
  color = PALETTE.neonCyan,
  accentColor = PALETTE.neonMagenta,
  opacity = 0.82,
} = {}) {
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uGlitch: { value: 0.18 },
      uMap: { value: map },
      uHasMap: { value: map ? 1.0 : 0.0 },
      uColor: { value: new THREE.Color(color) },
      uAccentColor: { value: new THREE.Color(accentColor) },
      uOpacity: { value: opacity },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;

      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
        vNormalView = normalize( normalMatrix * normal );
        vViewPos = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uGlitch;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uColor;
      uniform vec3 uAccentColor;
      uniform float uOpacity;

      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;

      float hash11( float p ) {
        p = fract( p * 0.1031 );
        p *= p + 33.33;
        p *= p + p;
        return fract( p );
      }

      void main() {
        vec2 uv = vUv;

        // Horizontal glitch band offset
        float glitchClock = floor( uTime * 6.0 );
        float glitchTrigger = step( 0.78, hash11( glitchClock ) );
        float bandIndex = floor( uv.y * 18.0 );
        float bandNoise = hash11( bandIndex + glitchClock * 7.13 );
        float glitchShift = ( bandNoise - 0.5 ) * 0.075 * uGlitch * glitchTrigger * step( 0.72, bandNoise );
        uv.x = clamp( uv.x + glitchShift, 0.0, 1.0 );

        // Crisp scanlines + drifting beam
        float scanline = 0.84 + 0.16 * sin( vUv.y * 185.0 - uTime * 7.0 );
        float sweep = smoothstep( 0.85, 1.0, sin( vUv.y * 5.0 - uTime * 2.2 ) ) * 0.28;

        // Fresnel edge boost
        vec3 n = normalize( vNormalView );
        vec3 v = normalize( vViewPos );
        float fresnel = pow( 1.0 - abs( dot( n, v ) ), 2.2 );

        // Gentle breathing
        float pulse = 0.92 + 0.08 * sin( uTime * 2.6 );

        vec3 baseCol = mix( uColor, uAccentColor, vUv.y * 0.45 + fresnel * 0.45 );
        float alpha = uOpacity;

        if ( uHasMap > 0.5 ) {
          vec4 texMain = texture2D( uMap, uv );
          vec4 texR = texture2D( uMap, vec2( clamp( uv.x + 0.004 * uGlitch, 0.0, 1.0 ), uv.y ) );
          vec4 texB = texture2D( uMap, vec2( clamp( uv.x - 0.004 * uGlitch, 0.0, 1.0 ), uv.y ) );
          vec3 mapRgb = vec3( texR.r, texMain.g, texB.b );
          float mapLuma = dot( mapRgb, vec3( 0.299, 0.587, 0.114 ) );

          baseCol = mix( baseCol * 0.65, mapRgb * 1.18, clamp( mapLuma * 1.35 + 0.25, 0.0, 1.0 ) );
          baseCol += mix( uColor, uAccentColor, fresnel ) * ( fresnel * 0.65 + sweep );
          alpha = clamp( ( texMain.a * ( 0.35 + mapLuma * 0.85 ) + fresnel * 0.38 ) * uOpacity, 0.0, 0.96 );
        } else {
          baseCol += uColor * ( fresnel * 0.75 + sweep );
          alpha = clamp( ( 0.42 + fresnel * 0.52 ) * uOpacity, 0.0, 0.92 );
        }

        baseCol *= scanline * pulse;
        gl_FragColor = vec4( baseCol, alpha );

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  return material;
}

/**
 * Custom shader definition for three/examples/jsm/objects/Reflector.js.
 * Preserves Reflector's tDiffuse / color / textureMatrix contract while adding:
 * - uWetMask: grayscale puddle distribution mask
 * - uTime & uRippleStrength: multi-source expanding raindrop ripple distortion
 * - uTint: cool rain-night reflection tint
 *
 * Note: After creating `new Reflector(geo, { shader: createWetReflectorShader(mask) })`,
 * set `reflector.material.transparent = true; reflector.material.depthWrite = false;`
 * and advance `reflector.material.uniforms.uTime.value`.
 */
export function createWetReflectorShader(wetMaskTexture, {
  rippleStrength = 0.018,
  tint = 0x9ec5e6,
  reflectionOpacity = 0.92,
} = {}) {
  return {
    name: 'WetPuddleReflectorShader',
    uniforms: {
      color: { value: null },
      tDiffuse: { value: null },
      textureMatrix: { value: null },
      uWetMask: { value: wetMaskTexture },
      uTime: { value: 0 },
      uRippleStrength: { value: rippleStrength },
      uTint: { value: new THREE.Color(tint) },
      uReflectionOpacity: { value: reflectionOpacity },
    },
    vertexShader: /* glsl */ `
      uniform mat4 textureMatrix;
      varying vec4 vReflectUv;
      varying vec2 vMaskUv;
      varying vec3 vWorldPos;

      #include <common>
      #include <logdepthbuf_pars_vertex>

      void main() {
        vReflectUv = textureMatrix * vec4( position, 1.0 );
        vMaskUv = uv;
        vWorldPos = ( modelMatrix * vec4( position, 1.0 ) ).xyz;

        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

        #include <logdepthbuf_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 color;
      uniform sampler2D tDiffuse;
      uniform sampler2D uWetMask;
      uniform float uTime;
      uniform float uRippleStrength;
      uniform vec3 uTint;
      uniform float uReflectionOpacity;

      varying vec4 vReflectUv;
      varying vec2 vMaskUv;
      varying vec3 vWorldPos;

      #include <logdepthbuf_pars_fragment>

      vec2 hash22( vec2 p ) {
        vec3 p3 = fract( vec3( p.xyx ) * vec3( 0.1031, 0.1030, 0.0973 ) );
        p3 += dot( p3, p3.yzx + 33.33 );
        return fract( ( p3.xx + p3.yz ) * p3.zy );
      }

      // Multi-cell expanding raindrop rings returning (dx, dy, ringHighlight)
      vec3 rainRipples( vec2 worldXZ, float time ) {
        vec2 p = worldXZ * 1.15;
        vec2 cellId = floor( p );
        vec2 cellUv = fract( p );

        vec2 gradAccum = vec2( 0.0 );
        float crestAccum = 0.0;

        for ( int j = -1; j <= 1; j++ ) {
          for ( int i = -1; i <= 1; i++ ) {
            vec2 neighbor = vec2( float( i ), float( j ) );
            vec2 id = cellId + neighbor;
            vec2 rnd = hash22( id );

            float cycle = fract( time * ( 0.42 + rnd.x * 0.28 ) + rnd.y * 6.2831 );
            vec2 dropCenter = neighbor + 0.18 + 0.64 * hash22( id + floor( time * 0.42 + rnd.y ) );
            vec2 diff = cellUv - dropCenter;
            float dist = length( diff );

            float radius = cycle * 0.68;
            float ringDist = dist - radius;
            float fade = ( 1.0 - cycle ) * ( 1.0 - cycle );

            float wave = exp( -abs( ringDist ) * 26.0 ) * sin( ringDist * 38.0 ) * fade;
            vec2 dir = dist > 0.0001 ? diff / dist : vec2( 0.0 );
            gradAccum += dir * wave;

            float crispRing = exp( -pow( ringDist * 34.0, 2.0 ) ) * fade;
            crestAccum += crispRing;
          }
        }

        return vec3( gradAccum, clamp( crestAccum, 0.0, 1.0 ) );
      }

      void main() {
        #include <logdepthbuf_fragment>

        float mask = texture2D( uWetMask, vMaskUv ).r;
        if ( mask < 0.02 ) discard;

        vec3 rip = rainRipples( vWorldPos.xz, uTime );
        float puddleWeight = smoothstep( 0.12, 0.78, mask );

        vec4 projUv = vReflectUv;
        projUv.xy += rip.xy * uRippleStrength * ( 0.35 + 0.65 * puddleWeight ) * projUv.w;

        vec4 refl = texture2DProj( tDiffuse, projUv );
        vec3 colorScale = mix( vec3( 0.88 ), clamp( color * 2.1, vec3( 0.55 ), vec3( 1.25 ) ), 0.45 );
        vec3 tintedRefl = refl.rgb * mix( vec3( 0.86 ), uTint, 0.32 ) * colorScale;

        // Crisp stylized anime raindrop ring glints inside puddles
        vec3 rippleGlint = vec3( 0.62, 0.88, 1.0 ) * rip.z * puddleWeight * 0.42;
        vec3 finalRgb = tintedRefl + rippleGlint;

        float alpha = clamp( mask * uReflectionOpacity + rip.z * puddleWeight * 0.12, 0.0, 0.90 );
        gl_FragColor = vec4( finalRgb, alpha );

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  };
}

/**
 * Water surface ShaderMaterial with concentric drip ripples (basin / vat)
 * or flowing water streaks (street drainage gutter).
 */
export function createWaterRippleMaterial({
  color = 0x1a425b,
  glowColor = 0x5ee0ff,
  opacity = 0.84,
  flowSpeed = 0.45,
  isStream = false,
} = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uGlowColor: { value: new THREE.Color(glowColor) },
      uOpacity: { value: opacity },
      uFlowSpeed: { value: flowSpeed },
      uIsStream: { value: isStream ? 1.0 : 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uGlowColor;
      uniform float uOpacity;
      uniform float uFlowSpeed;
      uniform float uIsStream;

      varying vec2 vUv;

      void main() {
        vec3 col = uColor;
        float highlight = 0.0;

        if ( uIsStream > 0.5 ) {
          // Flowing gutter stream with fine current ribbons + rain ticks
          float flow1 = sin( ( vUv.x * 18.0 - uTime * uFlowSpeed * 5.0 ) + sin( vUv.y * 8.0 ) * 1.4 );
          float flow2 = sin( ( vUv.x * 32.0 - uTime * uFlowSpeed * 8.0 ) - vUv.y * 5.0 );
          float ribbon = smoothstep( 0.55, 0.88, flow1 * 0.6 + flow2 * 0.4 );
          float edgeFoam = smoothstep( 0.36, 0.5, abs( vUv.y - 0.5 ) );
          highlight = ribbon * 0.55 + edgeFoam * 0.25;
        } else {
          // Concentric drip impact ripples centered at (0.5, 0.5)
          vec2 d = vUv - vec2( 0.5 );
          float r = length( d ) * 2.0;

          float waveA = sin( r * 22.0 - uTime * 4.8 );
          float waveB = sin( r * 14.0 - uTime * 3.1 + 1.4 );
          float atten = smoothstep( 1.05, 0.05, r );

          float ring1 = smoothstep( 0.68, 0.88, waveA ) * atten;
          float ring2 = smoothstep( 0.78, 0.94, waveB ) * atten * 0.5;
          float centerSplash = smoothstep( 0.14, 0.02, r ) * ( 0.55 + 0.45 * sin( uTime * 7.5 ) );

          highlight = clamp( ring1 * 0.75 + ring2 + centerSplash, 0.0, 1.0 );
        }

        // Stylized cel-stepped highlight blend
        float celRing = smoothstep( 0.28, 0.36, highlight ) * 0.55 + smoothstep( 0.68, 0.76, highlight ) * 0.45;
        col = mix( uColor, uGlowColor, celRing * 0.78 );
        float alpha = clamp( uOpacity + celRing * 0.12, 0.0, 0.96 );

        gl_FragColor = vec4( col, alpha );

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

/**
 * Animated sliding rainwater streaks for eaves and wooden lattice windows.
 */
export function createRainStreakMaterial({
  color = 0xb0e2ff,
  opacity = 0.46,
  speed = 0.85,
} = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
      uSpeed: { value: speed },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uSpeed;

      varying vec2 vUv;

      float hash11( float n ) {
        return fract( sin( n * 127.1 ) * 43758.5453123 );
      }

      void main() {
        float cols = 14.0;
        float colIdx = floor( vUv.x * cols );
        float colLocalX = fract( vUv.x * cols ) - 0.5;
        float seed = hash11( colIdx + 3.17 );

        float dropPhase = fract( 1.0 - vUv.y + uTime * uSpeed * ( 0.45 + seed * 0.55 ) + seed );
        float bead = exp( -pow( colLocalX * 8.5, 2.0 ) ) * smoothstep( 0.08, 0.0, abs( dropPhase - 0.14 ) );
        float tail = exp( -pow( colLocalX * 13.0, 2.0 ) ) * smoothstep( 0.14, 0.52, dropPhase ) * smoothstep( 0.72, 0.16, dropPhase );

        float mask = clamp( bead * 1.15 + tail * 0.55, 0.0, 1.0 );
        float verticalFade = smoothstep( 0.0, 0.08, vUv.y ) * smoothstep( 1.0, 0.90, vUv.y );
        float alpha = mask * verticalFade * uOpacity;

        if ( alpha < 0.015 ) discard;
        gl_FragColor = vec4( uColor * ( 0.9 + bead * 0.45 ), alpha );

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

/**
 * Generates a cool slate-indigo gradient CanvasTexture (#232A38 -> #343D4E)
 * matching the reference rain-night diorama studio backdrop.
 */
export function createSkyBackdropTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#202735');
  grad.addColorStop(0.32, PALETTE.bgTop);
  grad.addColorStop(0.68, '#2C3445');
  grad.addColorStop(1.0, PALETTE.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a seamless cool slate-indigo studio rain-night backdrop sky sphere
 * (#232A38 bottom -> #343D4E mid/upper) that also reflects naturally in wet puddles.
 * Also attaches `userData.backgroundTexture` for optional `scene.background` assignment.
 */
export function createSkyBackdrop({
  radius = 120,
  bottomColor = PALETTE.bgBottomHex,
  topColor = PALETTE.bgTopHex,
} = {}) {
  const geo = new THREE.SphereGeometry(radius, 32, 24);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uBottomColor: { value: new THREE.Color(bottomColor) },
      uTopColor: { value: new THREE.Color(topColor) },
      uZenithColor: { value: new THREE.Color(0x1d2432) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vLocalDir;
      void main() {
        vLocalDir = normalize( position );
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uBottomColor;
      uniform vec3 uTopColor;
      uniform vec3 uZenithColor;
      varying vec3 vLocalDir;

      void main() {
        float h = clamp( vLocalDir.y * 0.5 + 0.5, 0.0, 1.0 );
        vec3 col = mix( uBottomColor, uTopColor, smoothstep( 0.25, 0.68, h ) );
        col = mix( col, uZenithColor, smoothstep( 0.72, 1.0, h ) * 0.55 );
        gl_FragColor = vec4( col, 1.0 );

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const skyMesh = new THREE.Mesh(geo, mat);
  skyMesh.name = 'SkyBackdrop';
  skyMesh.renderOrder = -100;
  skyMesh.frustumCulled = false;
  skyMesh.userData.noOutline = true;
  skyMesh.userData.backgroundTexture = createSkyBackdropTexture();
  return skyMesh;
}
