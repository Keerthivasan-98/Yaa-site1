import * as THREE from "three";

/*
 * Procedural geometry for the village hero scene (no downloaded models).
 * Everything is deterministic, so the village looks the same on every visit.
 */

/** Small seeded PRNG (mulberry32). */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Cheap smooth noise in [-1, 1] from summed sines. */
export function noise2(x: number, z: number) {
  return (
    (Math.sin(x * 0.031) +
      Math.sin(z * 0.027 + 1.3) +
      0.8 * Math.sin((x + z) * 0.019 + 2.1) +
      0.5 * Math.sin(x * 0.071 - z * 0.053) +
      0.3 * Math.sin(x * 0.17 + z * 0.13)) /
    3.6
  );
}

/** Flat paddy plain in front, rolling land around, and a hill ridge (Kolli Hills) on the horizon. */
export function terrainGeometry(size = 440, segs = 170) {
  const g = new THREE.PlaneGeometry(size, size, segs, segs);
  g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const colors: number[] = [];
  const grass = new THREE.Color("#5f7f34");
  const dry = new THREE.Color("#9c8a4f");
  const hill = new THREE.Color("#4d6a3a");
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const n = noise2(x, z);
    // Distance from the village centre; the back (negative z) rises into the hill ridge,
    // the front stays flat for the paddy fields.
    const d = Math.hypot(x * 0.75, (z + 25) * (z < -25 ? 1 : 0.55));
    const ridge = smoothstep(70, 190, d) * (z < 0 ? 26 + 16 * n : 6 + 4 * n);
    const roll = smoothstep(40, 80, d) * 1.6 * noise2(x * 3.1, z * 2.7);
    pos.setY(i, ridge + roll);
    c.copy(grass).lerp(dry, Math.max(0, noise2(x * 2.3, z * 1.9)) * 0.55);
    c.lerp(hill, smoothstep(80, 170, d));
    colors.push(c.r, c.g, c.b);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}

/** One transplanted rice clump: a few thin tapered blades leaning outward (dark base, bright tips). */
export function riceClumpGeometry(blades = 5, height = 0.75) {
  const pos: number[] = [];
  const col: number[] = [];
  const idx: number[] = [];
  const segs = 3;
  const base = new THREE.Color("#2e5a1b");
  const tip = new THREE.Color("#b6cf5e");
  const c = new THREE.Color();
  for (let b = 0; b < blades; b++) {
    const a = (b / blades) * Math.PI * 2 + b * 0.7;
    const lean = 0.1 + (b % 3) * 0.07;
    const h = height * (0.8 + (b % 2) * 0.28);
    const w = 0.035;
    const dx = Math.cos(a);
    const dz = Math.sin(a);
    const start = pos.length / 3;
    for (let j = 0; j <= segs; j++) {
      const t = j / segs;
      const off = lean * t * t;
      const ww = w * (1 - t * 0.9);
      const cx = dx * off;
      const cz = dz * off;
      pos.push(cx + dz * ww, h * t, cz - dx * ww, cx - dz * ww, h * t, cz + dx * ww);
      c.copy(base).lerp(tip, t);
      col.push(c.r, c.g, c.b, c.r, c.g, c.b);
    }
    for (let j = 0; j < segs; j++) {
      const i = start + j * 2;
      idx.push(i, i + 1, i + 2, i + 1, i + 3, i + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Coconut palm trunk: gently curved, tapering, with bark rings. Returns the crown position too. */
export function palmTrunkGeometry() {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.25, 3, 0),
    new THREE.Vector3(0.8, 6, 0),
    new THREE.Vector3(1.5, 8.6, 0),
  ]);
  const tubular = 28;
  const radial = 7;
  const g = new THREE.TubeGeometry(curve, tubular, 0.2, radial, false);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const colors: number[] = [];
  const bark = new THREE.Color("#6e5a45");
  const ring = new THREE.Color("#4a3c2f");
  const c = new THREE.Color();
  const center = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let i = 0; i <= tubular; i++) {
    const u = i / tubular;
    curve.getPoint(u, center);
    const taper = 1.25 - 0.55 * u;
    for (let r = 0; r <= radial; r++) {
      const k = i * (radial + 1) + r;
      v.fromBufferAttribute(pos, k).sub(center).multiplyScalar(taper).add(center);
      pos.setXYZ(k, v.x, v.y, v.z);
      c.copy(bark).lerp(ring, Math.sin(u * 70) > 0.6 ? 0.6 : 0);
      colors.push(c.r, c.g, c.b);
    }
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return { geometry: g, crown: curve.getPoint(1) };
}

export const FROND_LENGTH = 3.6;

/** Coconut frond: a long folded leaf that rises then droops, widest in the middle. */
export function palmFrondGeometry(length = FROND_LENGTH, segs = 14) {
  const pos: number[] = [];
  const col: number[] = [];
  const idx: number[] = [];
  const base = new THREE.Color("#2b4d1e");
  const tip = new THREE.Color("#7a9c3c");
  const c = new THREE.Color();
  for (let j = 0; j <= segs; j++) {
    const t = j / segs;
    const x = length * t;
    const y = 0.9 * t - 2.3 * t * t;
    const w = 0.6 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.98 + 0.02)), 0.7) * (1 - 0.25 * t);
    const fold = w * 0.3;
    pos.push(x, y, -w, x, y + fold, 0, x, y, w);
    c.copy(base).lerp(tip, t);
    for (let k = 0; k < 3; k++) col.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < segs; j++) {
    const a = j * 3;
    const b = (j + 1) * 3;
    idx.push(a, a + 1, b, a + 1, b + 1, b, a + 1, a + 2, b + 1, a + 2, b + 2, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/**
 * Wind sway for instanced foliage: patches a standard material's vertex shader.
 * `heightAxis` picks which local coordinate measures distance from the root (y for rice, x for fronds).
 */
export function addWind(
  material: THREE.MeshStandardMaterial,
  time: { value: number },
  opts: { heightAxis: "x" | "y"; reach: number; amp: number },
) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = time;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nuniform float uTime;")
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec4 wRoot = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        #else
          vec4 wRoot = vec4(0.0);
        #endif
        float wH = clamp(position.${opts.heightAxis} / ${opts.reach.toFixed(2)}, 0.0, 1.0);
        float wGust = sin(uTime * 1.3 + wRoot.x * 0.21 + wRoot.z * 0.17) * 0.6 + sin(uTime * 2.9 + wRoot.x * 0.9) * 0.25;
        transformed.${opts.heightAxis === "y" ? "x" : "y"} += wGust * wH * wH * ${opts.amp.toFixed(3)};
        transformed.z += cos(uTime * 1.1 + wRoot.x * 0.3) * wH * wH * ${(opts.amp * 0.5).toFixed(3)};`,
      );
  };
  material.customProgramCacheKey = () => `wind-${opts.heightAxis}-${opts.reach}-${opts.amp}`;
  return material;
}
