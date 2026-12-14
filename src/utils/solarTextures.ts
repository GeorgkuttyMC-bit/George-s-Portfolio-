import * as THREE from "three";

// Deterministic PRNG for consistent, rich procedural planetary maps
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Fast tileable 2D value noise in spherical coordinates for seamless planet textures
function createNoise2D(seed: number) {
  const rand = mulberry32(seed);
  const size = 64;
  const grid = new Float32Array(size * size);
  for (let i = 0; i < grid.length; i++) grid[i] = rand();

  const sample = (x: number, y: number): number => {
    const xi = ((Math.floor(x) % size) + size) % size;
    const yi = ((Math.floor(y) % size) + size) % size;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    const x1 = (xi + 1) % size;
    const y1 = (yi + 1) % size;
    const a = grid[yi * size + xi];
    const b = grid[yi * size + x1];
    const c = grid[y1 * size + xi];
    const d = grid[y1 * size + x1];
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };

  return (x: number, y: number, octaves = 5): number => {
    let value = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let o = 0; o < octaves; o++) {
      value += sample(x * freq, y * freq) * amp;
      norm += amp;
      amp *= 0.5;
      freq *= 2.02;
    }
    return value / norm;
  };
}

function finalizeColorTexture(canvas: HTMLCanvasElement, maxAnisotropy: number): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  tex.needsUpdate = true;
  return tex;
}

function finalizeDataTexture(canvas: HTMLCanvasElement, maxAnisotropy: number): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Earth-like Azure Planet (Hubbell) — Deep oceans, emerald/ochre continents, polar ice, clouds & bump
 */
export function createEarthTextures(maxAnisotropy: number) {
  const w = 512;
  const h = 256;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext("2d")!;
  const imgData = ctx.createImageData(w, h);

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext("2d")!;
  const bumpData = bCtx.createImageData(w, h);

  const fbm = createNoise2D(101);
  const detailFbm = createNoise2D(202);

  for (let y = 0; y < h; y++) {
    const v = y / h;
    const lat = Math.abs(v - 0.5) * 2; // 0 equator -> 1 pole
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const angle = u * Math.PI * 2;
      // Seamless cylindrical projection wrap
      const nx = Math.cos(angle) * 2.4 + 4;
      const nz = Math.sin(angle) * 2.4 + 4;
      const ny = v * 4.5;

      const elevation = fbm(nx + ny * 0.35, nz + ny * 0.9, 5);
      const moisture = detailFbm(nx * 1.7 + 8, ny * 2.1 + nz * 0.5, 4);

      let r = 0;
      let g = 0;
      let b = 0;
      let bump = 90;

      // Polar ice caps
      const iceThreshold = 0.84 - (elevation - 0.5) * 0.18;
      if (lat > iceThreshold) {
        r = 228;
        g = 240;
        b = 252;
        bump = 165;
      } else if (elevation < 0.49) {
        // Ocean depths -> coastal turquoise
        const depth = Math.max(0, Math.min(1, elevation / 0.49));
        const shallow = Math.pow(depth, 3.2);
        r = 10 + shallow * 28;
        g = 36 + shallow * 98;
        b = 98 + shallow * 115;
        bump = 60;
      } else {
        // Continents: lush forests, arid savannas, alpine peaks
        const landH = (elevation - 0.49) / 0.51;
        bump = Math.min(255, Math.floor(125 + landH * 130));
        if (landH > 0.62) {
          // Snow-capped mountains
          r = 195 + landH * 50;
          g = 200 + landH * 48;
          b = 212 + landH * 40;
        } else if (moisture < 0.44 && lat < 0.55) {
          // Warm desert / ochre plains
          r = 176 + landH * 42;
          g = 148 + landH * 30;
          b = 96 + landH * 20;
        } else {
          // Emerald / forest greens
          r = 34 + landH * 65;
          g = 108 + landH * 54 - moisture * 22;
          b = 58 + landH * 28;
        }
      }

      const idx = (y * w + x) * 4;
      imgData.data[idx] = r;
      imgData.data[idx + 1] = g;
      imgData.data[idx + 2] = b;
      imgData.data[idx + 3] = 255;

      bumpData.data[idx] = bump;
      bumpData.data[idx + 1] = bump;
      bumpData.data[idx + 2] = bump;
      bumpData.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgData, 0, 0);
  bCtx.putImageData(bumpData, 0, 0);

  // Swirling atmospheric clouds canvas
  const cloudCanvas = document.createElement("canvas");
  cloudCanvas.width = w;
  cloudCanvas.height = h;
  const cCtx = cloudCanvas.getContext("2d")!;
  const cloudData = cCtx.createImageData(w, h);
  const cloudFbm = createNoise2D(309);

  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const angle = u * Math.PI * 2;
      const swirl = Math.sin(v * Math.PI * 5) * 0.45;
      const n = cloudFbm(
        Math.cos(angle + swirl) * 3.1 + 6,
        Math.sin(angle + swirl) * 3.1 + v * 5.2,
        5
      );
      const alpha = Math.max(0, Math.min(1, (n - 0.49) * 3.6));
      const idx = (y * w + x) * 4;
      cloudData.data[idx] = 245;
      cloudData.data[idx + 1] = 250;
      cloudData.data[idx + 2] = 255;
      cloudData.data[idx + 3] = Math.floor(alpha * 220);
    }
  }
  cCtx.putImageData(cloudData, 0, 0);

  return {
    map: finalizeColorTexture(colorCanvas, maxAnisotropy),
    bumpMap: finalizeDataTexture(bumpCanvas, maxAnisotropy),
    cloudMap: finalizeColorTexture(cloudCanvas, maxAnisotropy),
  };
}

/**
 * Mars-like Crimson Planet (Sprinklr) — Iron-oxide terrain, dark basaltic basins, canyons & polar frost
 */
export function createMarsTextures(maxAnisotropy: number) {
  const w = 512;
  const h = 256;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext("2d")!;
  const imgData = ctx.createImageData(w, h);

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext("2d")!;
  const bumpData = bCtx.createImageData(w, h);

  const fbm = createNoise2D(415);
  const ridgeFbm = createNoise2D(521);
  const rand = mulberry32(618);

  // Pre-generate procedural impact craters
  const craters = Array.from({ length: 28 }, () => ({
    u: rand(),
    v: 0.15 + rand() * 0.7,
    r: 0.015 + rand() * 0.045,
  }));

  for (let y = 0; y < h; y++) {
    const v = y / h;
    const lat = Math.abs(v - 0.5) * 2;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const angle = u * Math.PI * 2;
      const nx = Math.cos(angle) * 2.8 + 5;
      const nz = Math.sin(angle) * 2.8 + 5;
      const ny = v * 4.8;

      const base = fbm(nx, nz + ny, 5);
      const ridge = 1 - Math.abs(ridgeFbm(nx * 2.1 + 3, ny * 2.4 + nz, 4) * 2 - 1);

      let craterDelta = 0;
      for (let c = 0; c < craters.length; c++) {
        const cr = craters[c];
        let du = Math.abs(u - cr.u);
        if (du > 0.5) du = 1 - du;
        const dv = (v - cr.v) * 0.65;
        const dist = Math.sqrt(du * du + dv * dv);
        if (dist < cr.r) {
          const t = dist / cr.r;
          // Depressed bowl + raised rim
          craterDelta += t < 0.75 ? -(1 - t / 0.75) * 0.25 : (1 - Math.abs(t - 0.87) / 0.13) * 0.12;
        }
      }

      const hVal = Math.max(0, Math.min(1, base * 0.75 + ridge * 0.25 + craterDelta));

      let r = 135 + hVal * 105;
      let g = 54 + hVal * 72;
      let b = 30 + hVal * 42;

      // Subtle emerald-teal mineral rift highlight connecting Sprinklr identity
      if (ridge > 0.88 && lat < 0.65) {
        r = r * 0.65 + 45;
        g = g * 0.7 + 70;
        b = b * 0.7 + 62;
      }

      // Polar frost caps
      if (lat > 0.89 - (hVal - 0.5) * 0.1) {
        r = 232;
        g = 224;
        b = 216;
      }

      const idx = (y * w + x) * 4;
      imgData.data[idx] = Math.min(255, Math.max(0, r));
      imgData.data[idx + 1] = Math.min(255, Math.max(0, g));
      imgData.data[idx + 2] = Math.min(255, Math.max(0, b));
      imgData.data[idx + 3] = 255;

      const bump = Math.floor(hVal * 255);
      bumpData.data[idx] = bump;
      bumpData.data[idx + 1] = bump;
      bumpData.data[idx + 2] = bump;
      bumpData.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgData, 0, 0);
  bCtx.putImageData(bumpData, 0, 0);

  return {
    map: finalizeColorTexture(colorCanvas, maxAnisotropy),
    bumpMap: finalizeDataTexture(bumpCanvas, maxAnisotropy),
  };
}

/**
 * Ringed Amethyst Gas Giant (Provise) — Turbulent atmospheric storm bands & luminous vortex
 */
export function createGasGiantTextures(
  maxAnisotropy: number,
  palette: [number, number, number][],
  seed: number
) {
  const w = 512;
  const h = 256;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext("2d")!;
  const imgData = ctx.createImageData(w, h);

  const fbm = createNoise2D(seed);

  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const angle = u * Math.PI * 2;
      const turb = fbm(Math.cos(angle) * 2.5 + 4, Math.sin(angle) * 2.5 + v * 9.0, 5);
      const bandCoord = v * 7.5 + (turb - 0.5) * 1.35 + Math.sin(v * Math.PI * 6) * 0.25;
      const bandWave = (Math.sin(bandCoord * Math.PI) + 1) * 0.5;
      const t = Math.max(0, Math.min(0.999, bandWave * (palette.length - 1)));
      const i0 = Math.floor(t);
      const i1 = Math.min(palette.length - 1, i0 + 1);
      const frac = t - i0;

      let r = palette[i0][0] + (palette[i1][0] - palette[i0][0]) * frac;
      let g = palette[i0][1] + (palette[i1][1] - palette[i0][1]) * frac;
      let b = palette[i0][2] + (palette[i1][2] - palette[i0][2]) * frac;

      // Iconic storm oval
      const du = (u - 0.35) * 2.2;
      const dv = (v - 0.6) * 5.2;
      const stormDist = Math.sqrt(du * du + dv * dv);
      if (stormDist < 0.24) {
        const s = 1 - stormDist / 0.24;
        r = r + s * 68;
        g = g + s * 42;
        b = b + s * 58;
      }

      const idx = (y * w + x) * 4;
      imgData.data[idx] = Math.min(255, r);
      imgData.data[idx + 1] = Math.min(255, g);
      imgData.data[idx + 2] = Math.min(255, b);
      imgData.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgData, 0, 0);

  return {
    map: finalizeColorTexture(colorCanvas, maxAnisotropy),
  };
}

/**
 * Translucent Multi-Band Planetary Ring Texture (radial strip mapped onto RingGeometry)
 */
export function createPlanetaryRingTexture(
  innerColor: string,
  midColor: string,
  outerColor: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0.0, "rgba(0,0,0,0)");
  grad.addColorStop(0.12, innerColor);
  grad.addColorStop(0.32, midColor);
  grad.addColorStop(0.45, "rgba(0,0,0,0.08)"); // Cassini-style division gap
  grad.addColorStop(0.54, outerColor);
  grad.addColorStop(0.78, midColor);
  grad.addColorStop(0.92, innerColor);
  grad.addColorStop(1.0, "rgba(0,0,0,0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 64);

  // Fine concentric ice/dust striations
  const rand = mulberry32(991);
  for (let i = 0; i < 90; i++) {
    const x = 35 + rand() * 440;
    const width = 1 + rand() * 3.5;
    ctx.fillStyle = rand() > 0.45 ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.28)";
    ctx.fillRect(x, 0, width, 64);
  }

  return finalizeColorTexture(canvas, maxAnisotropy);
}

/**
 * Cratered Lunar Moon Texture
 */
export function createMoonTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 256;
  const h = 128;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const imgData = ctx.createImageData(w, h);
  const fbm = createNoise2D(777);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const angle = u * Math.PI * 2;
      const n = fbm(Math.cos(angle) * 3 + 5, Math.sin(angle) * 3 + v * 5, 4);
      const shade = Math.floor(110 + n * 115);
      const idx = (y * w + x) * 4;
      imgData.data[idx] = shade;
      imgData.data[idx + 1] = shade;
      imgData.data[idx + 2] = Math.min(255, shade + 8);
      imgData.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgData, 0, 0);
  return finalizeColorTexture(canvas, maxAnisotropy);
}

/**
 * Soft Radial Sprite Texture for Anamorphic Solar Flare & Nebula Clouds
 */
export function createFlareTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const cx = size / 2;
  const cy = size / 2;

  // Radial core glow
  const radial = ctx.createRadialGradient(cx, cy, 0, cx, cy, cx);
  radial.addColorStop(0.0, "rgba(255, 250, 225, 1.0)");
  radial.addColorStop(0.18, "rgba(255, 200, 110, 0.72)");
  radial.addColorStop(0.45, "rgba(255, 120, 40, 0.22)");
  radial.addColorStop(0.75, "rgba(90, 130, 255, 0.06)");
  radial.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, size, size);

  // Anamorphic cinematic horizontal streak
  const streak = ctx.createLinearGradient(0, cy, size, cy);
  streak.addColorStop(0.0, "rgba(120, 175, 255, 0.0)");
  streak.addColorStop(0.28, "rgba(165, 210, 255, 0.22)");
  streak.addColorStop(0.5, "rgba(255, 245, 215, 0.85)");
  streak.addColorStop(0.72, "rgba(165, 210, 255, 0.22)");
  streak.addColorStop(1.0, "rgba(120, 175, 255, 0.0)");
  ctx.fillStyle = streak;
  ctx.fillRect(0, cy - 3, size, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Custom GLSL Boiling Solar Photosphere Material
 */
export function createSunPhotosphereMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying vec3 vViewDir;

      void main() {
        vPosition = position;
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying vec3 vViewDir;

      float hash(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      float noise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(
            mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
            mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x),
            f.y
          ),
          mix(
            mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
            mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x),
            f.y
          ),
          f.z
        );
      }

      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p = p * 2.04 + vec3(0.13, -0.17, 0.21);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 p = normalize(vPosition) * 3.1;
        float t = uTime * 0.22;
        float q = fbm(p + vec3(t, -t * 0.6, t * 0.4));
        float plasma = fbm(p * 1.45 + vec3(q * 2.2) - vec3(0.0, t * 0.85, 0.0));

        // Fiery solar palette: deep crimson sunspots -> incandescent orange -> white-gold core
        vec3 deepRed = vec3(0.68, 0.14, 0.02);
        vec3 moltenOrange = vec3(1.0, 0.46, 0.06);
        vec3 solarGold = vec3(1.0, 0.82, 0.28);
        vec3 whiteHot = vec3(1.0, 0.98, 0.88);

        vec3 col = mix(deepRed, moltenOrange, smoothstep(0.24, 0.52, plasma));
        col = mix(col, solarGold, smoothstep(0.50, 0.74, plasma));
        col = mix(col, whiteHot, smoothstep(0.72, 0.92, plasma));

        // Fiery Fresnel rim brightening for cinematic VFX silhouette
        float fresnel = pow(1.0 - max(0.0, dot(normalize(vNormal), normalize(vViewDir))), 2.2);
        col += vec3(1.0, 0.62, 0.18) * fresnel * 0.85;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

/**
 * Volumetric Solar Corona Shell (Additive Fresnel Halo)
 */
export function createSunCoronaMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vPos;

      void main() {
        vPos = position;
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vPos;

      void main() {
        float ndotv = max(0.0, dot(-normalize(vNormal), normalize(vViewDir)));
        float glow = pow(ndotv, 2.8);
        float pulse = 0.92 + 0.08 * sin(uTime * 1.8 + vPos.x * 3.0 + vPos.y * 2.5);
        vec3 innerCol = vec3(1.0, 0.76, 0.28);
        vec3 outerCol = vec3(1.0, 0.28, 0.04);
        vec3 col = mix(outerCol, innerCol, ndotv);
        gl_FragColor = vec4(col * pulse, glow * 0.72);
      }
    `,
  });
}

/**
 * Planetary Atmospheric Scattering Shell (Fresnel Rim Glow)
 */
export function createAtmosphereMaterial(hexColor: number, intensity = 0.85): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(hexColor) },
      uIntensity: { value: intensity },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        float rim = 1.0 - max(0.0, dot(normalize(vNormal), normalize(vViewDir)));
        float glow = pow(rim, 3.0) * uIntensity;
        gl_FragColor = vec4(uColor, glow);
      }
    `,
  });
}

/**
 * Deep-Space Cosmic Nebula Backdrop Sphere Shader
 */
export function createNebulaBackdropMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec3 vDir;

      float hash(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      float noise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(
            mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
            mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x),
            f.y
          ),
          mix(
            mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
            mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x),
            f.y
          ),
          f.z
        );
      }

      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.05;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float n1 = fbm(d * 2.4 + vec3(uTime * 0.008, 0.0, 0.0));
        float n2 = fbm(d * 4.8 - vec3(0.0, uTime * 0.006, 0.0));
        // Galactic plane band tilted diagonally
        float band = exp(-abs(d.y * 0.85 + d.x * 0.42) * 3.6);

        vec3 voidBlack = vec3(0.012, 0.014, 0.032);
        vec3 deepIndigo = vec3(0.06, 0.08, 0.22);
        vec3 nebulaViolet = vec3(0.24, 0.09, 0.34);
        vec3 nebulaCyan = vec3(0.04, 0.24, 0.34);
        vec3 warmDust = vec3(0.26, 0.10, 0.08);

        vec3 col = voidBlack;
        col += deepIndigo * n1 * 0.7;
        col += nebulaViolet * smoothstep(0.45, 0.85, n1) * band * 0.72;
        col += nebulaCyan * smoothstep(0.50, 0.88, n2) * band * 0.52;
        col += warmDust * smoothstep(0.58, 0.90, n1 * n2 * 1.9) * band * 0.45;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}
