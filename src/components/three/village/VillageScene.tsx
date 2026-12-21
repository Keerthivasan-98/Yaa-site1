"use client";

import { Environment, Sky, Sparkles } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { BRAND } from "../parts";
import type { SceneProps } from "../Scene3D";
import { addWind, FROND_LENGTH, palmFrondGeometry, palmTrunkGeometry, riceClumpGeometry, rng, terrainGeometry } from "./geometry";

/*
 * Hero scene: our development centre in a Tamil Nadu village (Rasipuram, Namakkal) at golden hour.
 * Paddy fields sway in the wind, coconut palms cast long shadows, tiled-roof houses and a temple tower
 * sit around a modern glass office whose lit windows send data arcs out toward our other offices.
 * Everything is procedural (no model or HDR downloads). Decorative only: hidden from assistive tech.
 */

/** Sun low in the west, behind and to the left of the camera's view. */
const SUN = new THREE.Vector3(-60, 11, -45);
const SUN_DIR = SUN.clone().normalize();
/** Shared animation clock for the custom shaders (one scene on screen at a time). */
const uTime = { value: 0 };
const LOOK = new THREE.Vector3();
const M = new THREE.Matrix4();
const M2 = new THREE.Matrix4();
const Q = new THREE.Quaternion();
const E = new THREE.Euler();
const P = new THREE.Vector3();
const S = new THREE.Vector3();
const C = new THREE.Color();

/** Office footprint (kept clear of palms and rice). */
const OFFICE = { x: 10, z: -10, w: 15, d: 9, h: 8 };
/** Dirt road from the foreground to the office entrance. */
const ROAD = { from: new THREE.Vector2(1, 34), to: new THREE.Vector2(9, -5), width: 3.2 };
const roadX = (z: number) => ROAD.from.x + ((ROAD.from.y - z) / (ROAD.from.y - ROAD.to.y)) * (ROAD.to.x - ROAD.from.x);
const FIELD = { x0: -38, x1: 38, z0: 1.5, z1: 27 };
const PLOT = { w: 9.5, d: 6.5 };

function Clock({ still }: { still: boolean }) {
  useFrame((_, dt) => {
    if (!still) uTime.value += Math.min(dt, 0.1);
  });
  return null;
}

function Terrain() {
  const geo = useMemo(() => terrainGeometry(), []);
  return (
    <mesh geometry={geo} receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.95} />
    </mesh>
  );
}

/** Flooded paddy plots with transplanted rice, earth bunds between plots, and the road. */
function Paddy({ narrow }: { narrow: boolean }) {
  const rice = useMemo(() => {
    const geo = riceClumpGeometry();
    const mat = addWind(
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide }),
      uTime,
      { heightAxis: "y", reach: 0.9, amp: 0.16 },
    );
    const rand = rng(11);
    const step = narrow ? 1.05 : 0.78;
    const mats: THREE.Matrix4[] = [];
    for (let z = FIELD.z0; z < FIELD.z1; z += step * 0.92) {
      for (let x = FIELD.x0; x < FIELD.x1; x += step) {
        const px = x + (rand() - 0.5) * 0.25;
        const pz = z + (rand() - 0.5) * 0.25;
        const lx = (((px - FIELD.x0) % PLOT.w) + PLOT.w) % PLOT.w;
        const lz = (((pz - FIELD.z0) % PLOT.d) + PLOT.d) % PLOT.d;
        if (lx < 0.6 || lz < 0.6) continue; // bund
        if (Math.abs(px - roadX(pz)) < ROAD.width * 0.75) continue; // road
        const plot = Math.floor((px - FIELD.x0) / PLOT.w) * 31 + Math.floor((pz - FIELD.z0) / PLOT.d) * 17;
        if (plot % 7 === 3) continue; // freshly flooded plot: open water reflects the sky
        const s = 0.8 + rand() * 0.45 + (plot % 3) * 0.08;
        E.set(0, rand() * Math.PI * 2, 0);
        mats.push(new THREE.Matrix4().compose(P.set(px, 0.02, pz), Q.setFromEuler(E), S.set(s, s, s)));
      }
    }
    const mesh = new THREE.InstancedMesh(geo, mat, mats.length);
    mats.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    mesh.receiveShadow = true;
    return mesh;
  }, [narrow]);

  const bunds = useMemo(() => {
    const geo = new THREE.BoxGeometry(1, 1, 1);
    geo.translate(0, 0.5, 0);
    const mat = new THREE.MeshStandardMaterial({ color: "#7c6443", roughness: 1 });
    const list: [number, number, number, number][] = [];
    for (let x = FIELD.x0; x <= FIELD.x1 + 0.1; x += PLOT.w) list.push([x + 0.3, (FIELD.z0 + FIELD.z1) / 2, 0.55, FIELD.z1 - FIELD.z0]);
    for (let z = FIELD.z0; z <= FIELD.z1 + 0.1; z += PLOT.d) list.push([0, z + 0.3, FIELD.x1 - FIELD.x0, 0.55]);
    const mesh = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach(([x, z, w, d], i) => mesh.setMatrixAt(i, M.compose(P.set(x, 0, z), Q.identity(), S.set(w, 0.22, d))));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    mesh.receiveShadow = true;
    return mesh;
  }, []);

  const road = useMemo(() => {
    const dir = ROAD.to.clone().sub(ROAD.from);
    return { len: dir.length() + 2, angle: Math.atan2(dir.x, dir.y), mid: ROAD.from.clone().add(ROAD.to).multiplyScalar(0.5) };
  }, []);

  return (
    <group>
      {/* Standing water: smooth and slightly metallic so it mirrors the warm sky. */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.06, (FIELD.z0 + FIELD.z1) / 2]} receiveShadow>
        <planeGeometry args={[FIELD.x1 - FIELD.x0, FIELD.z1 - FIELD.z0]} />
        <meshStandardMaterial color="#56664c" roughness={0.12} metalness={0.55} />
      </mesh>
      <primitive object={bunds} />
      <primitive object={rice} />
      <group position={[road.mid.x, 0.1, road.mid.y]} rotation-y={road.angle}>
        <mesh rotation-x={-Math.PI / 2} receiveShadow>
          <planeGeometry args={[ROAD.width, road.len]} />
          <meshStandardMaterial color="#a4855a" roughness={1} />
        </mesh>
      </group>
    </group>
  );
}

/** Coconut palms: instanced trunks, fronds (wind-animated) and coconuts. */
function Palms({ narrow }: { narrow: boolean }) {
  const { trunks, fronds, nuts } = useMemo(() => {
    const rand = rng(5);
    const spots: [number, number][] = [];
    // Along the back edge of the fields, the classic Tamil Nadu skyline.
    for (let x = -40; x <= 40; x += 5.5) if (rand() > 0.25) spots.push([x + rand() * 2, -0.5 + rand() * 2]);
    // Through the village.
    while (spots.length < (narrow ? 22 : 34)) {
      const x = (rand() - 0.5) * 84;
      const z = -4 - rand() * 34;
      if (Math.abs(x - OFFICE.x) < OFFICE.w / 2 + 2.5 && Math.abs(z - OFFICE.z) < OFFICE.d / 2 + 2.5) continue;
      spots.push([x, z]);
    }
    // Two tall ones framing the foreground.
    spots.push([-17, 22], [24, 17]);

    const { geometry: trunkGeo, crown } = palmTrunkGeometry();
    const trunkMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
    const frondGeo = palmFrondGeometry();
    const frondMat = addWind(
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide }),
      uTime,
      { heightAxis: "x", reach: FROND_LENGTH, amp: 0.28 },
    );
    const nutGeo = new THREE.SphereGeometry(0.26, 8, 6);
    const nutMat = new THREE.MeshStandardMaterial({ color: "#6b5a2a", roughness: 0.6 });

    const perPalm = 11;
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, spots.length);
    const fronds = new THREE.InstancedMesh(frondGeo, frondMat, spots.length * perPalm);
    const nuts = new THREE.InstancedMesh(nutGeo, nutMat, spots.length * 4);
    const green = new THREE.Color("#ffffff");
    const dried = new THREE.Color("#c9a25a");
    spots.forEach(([x, z], i) => {
      const s = (z > 10 ? 1.35 : 0.85) + rand() * 0.4;
      const yaw = rand() * Math.PI * 2;
      M.compose(P.set(x, 0, z), Q.setFromEuler(E.set(0, yaw, 0)), S.set(s, s * (0.9 + rand() * 0.3), s));
      trunks.setMatrixAt(i, M);
      for (let k = 0; k < perPalm; k++) {
        const old = k >= perPalm - 2; // a couple of drooping, drying fronds per palm
        E.set(0, (k / perPalm) * Math.PI * 2 + rand() * 0.4, old ? -0.75 - rand() * 0.3 : -0.05 + rand() * 0.45);
        M2.compose(crown, Q.setFromEuler(E), S.set(1, 1, 1));
        fronds.setMatrixAt(i * perPalm + k, M2.premultiply(M));
        fronds.setColorAt(i * perPalm + k, C.copy(green).lerp(dried, old ? 0.9 : rand() * 0.25));
      }
      for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        M2.compose(P.set(crown.x + Math.cos(a) * 0.3, crown.y - 0.35, Math.sin(a) * 0.3), Q.identity(), S.set(1, 1, 1));
        nuts.setMatrixAt(i * 4 + k, M2.premultiply(M));
      }
    });
    for (const m of [trunks, fronds, nuts]) {
      m.instanceMatrix.needsUpdate = true;
      m.computeBoundingSphere();
      m.castShadow = true;
      m.receiveShadow = true;
    }
    return { trunks, fronds, nuts };
  }, [narrow]);
  return (
    <group>
      <primitive object={trunks} />
      <primitive object={fronds} />
      <primitive object={nuts} />
    </group>
  );
}

type House = [x: number, z: number, w: number, d: number, h: number, rot: number, flat: boolean, color: string];
const HOUSES: House[] = [
  [-14, -6, 4, 3.2, 2.6, 0.1, false, "#efe6d6"],
  [-19.5, -10, 3.4, 3, 2.4, -0.2, true, "#d9a25b"],
  [-25, -5, 4.2, 3.4, 2.8, 0.3, false, "#e6d3b3"],
  [-9.5, -14, 3.6, 3, 2.5, 0, true, "#a9c3cf"],
  [-16, -18, 4.4, 3.6, 2.7, 0.15, false, "#efe6d6"],
  [-28, -14, 3.8, 3, 2.5, -0.1, false, "#d99a8f"],
  [-6, -23, 4, 3.2, 2.6, 0.25, false, "#e9dcc4"],
  [-22, -25, 3.6, 3.2, 2.4, 0, true, "#efe6d6"],
  [-33, -22, 4, 3, 2.5, 0.2, false, "#e6d3b3"],
  [24, -6, 3.8, 3.2, 2.6, -0.25, false, "#e6d3b3"],
  [28.5, -12.5, 4.2, 3.4, 2.7, 0.1, true, "#d9a25b"],
  [22, -21, 3.6, 3, 2.5, -0.05, false, "#efe6d6"],
  [31, -3, 3.4, 3, 2.4, 0.4, false, "#a9c3cf"],
  [34, -19, 4, 3.2, 2.6, -0.3, false, "#d99a8f"],
];

/** Village houses: lime-washed walls, Mangalore-tile hip roofs or flat concrete terraces, lit windows. */
function Village() {
  const { walls, roofs, lights } = useMemo(() => {
    const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    const pyramid = new THREE.ConeGeometry(Math.SQRT1_2, 1, 4).rotateY(Math.PI / 4).translate(0, 0.5, 0);
    const walls = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ roughness: 0.9 }), HOUSES.length * 2);
    const roofs = new THREE.InstancedMesh(pyramid, new THREE.MeshStandardMaterial({ roughness: 0.8 }), HOUSES.length);
    const lights = new THREE.InstancedMesh(box, new THREE.MeshBasicMaterial({ color: "#ffc46b", toneMapped: false }), HOUSES.length * 2);
    const rand = rng(3);
    let wi = 0;
    let ri = 0;
    HOUSES.forEach(([x, z, w, d, h, rot, flat, color], i) => {
      Q.setFromEuler(E.set(0, rot, 0));
      walls.setMatrixAt(wi, M.compose(P.set(x, 0, z), Q, S.set(w, h, d)));
      walls.setColorAt(wi++, C.set(color));
      if (flat) {
        // Terrace parapet.
        walls.setMatrixAt(wi, M.compose(P.set(x, h, z), Q, S.set(w + 0.2, 0.35, d + 0.2)));
        walls.setColorAt(wi++, C.set("#d8d2c6"));
      } else {
        roofs.setMatrixAt(ri, M.compose(P.set(x, h, z), Q, S.set(w + 0.9, 1.5 + rand() * 0.4, d + 0.9)));
        roofs.setColorAt(ri++, C.set("#a8482a").offsetHSL(0, 0, (rand() - 0.5) * 0.08));
      }
      // Window and doorway glow on the front face.
      for (let k = 0; k < 2; k++) {
        const off = new THREE.Vector3(k === 0 ? -w * 0.22 : w * 0.22, k === 0 ? h * 0.38 : 0, d / 2 + 0.02).applyQuaternion(Q);
        lights.setMatrixAt(i * 2 + k, M.compose(P.set(x + off.x, off.y, z + off.z), Q, S.set(k === 0 ? 0.55 : 0.75, k === 0 ? 0.6 : 1.5, 0.04)));
      }
    });
    walls.count = wi;
    roofs.count = ri;
    for (const m of [walls, roofs, lights]) {
      m.instanceMatrix.needsUpdate = true;
      m.computeBoundingSphere();
    }
    walls.castShadow = roofs.castShadow = true;
    walls.receiveShadow = roofs.receiveShadow = true;
    return { walls, roofs, lights };
  }, []);
  return (
    <group>
      <primitive object={walls} />
      <primitive object={roofs} />
      <primitive object={lights} />
      <Gopuram position={[-31, 0, -33]} />
      <WaterTank position={[-3, 0, -30]} />
    </group>
  );
}

/** Small temple tower (gopuram): tapering tiers with a gold kalasam on top. */
function Gopuram(props: { position: [number, number, number] }) {
  const tiers = [0, 1, 2, 3, 4, 5];
  return (
    <group {...props}>
      {tiers.map((t) => (
        <mesh key={t} position={[0, 1 + t * 1.55, 0]} castShadow>
          <boxGeometry args={[5.2 - t * 0.7, t === 0 ? 2 : 1.4, 3.4 - t * 0.42]} />
          <meshStandardMaterial color={t % 2 ? "#cfae7e" : "#dcc093"} roughness={0.85} />
        </mesh>
      ))}
      <mesh position={[0, 10.2, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.9, 1.2, 12]} />
        <meshStandardMaterial color="#c99a4a" roughness={0.85} />
      </mesh>
      <mesh position={[0, 11.1, 0]}>
        <sphereGeometry args={[0.32, 12, 10]} />
        <meshStandardMaterial color="#e8b84a" metalness={0.9} roughness={0.25} />
      </mesh>
    </group>
  );
}

/** The village overhead water tank on concrete legs. */
function WaterTank(props: { position: [number, number, number] }) {
  return (
    <group {...props}>
      {[
        [-1.4, -1.4],
        [1.4, -1.4],
        [-1.4, 1.4],
        [1.4, 1.4],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 3.5, z]} castShadow>
          <boxGeometry args={[0.35, 7, 0.35]} />
          <meshStandardMaterial color="#cfc8bb" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 8.2, 0]} castShadow>
        <cylinderGeometry args={[2.6, 2.4, 2.6, 20]} />
        <meshStandardMaterial color="#e4ded2" roughness={0.85} />
      </mesh>
    </group>
  );
}

/** Glass facade texture: a grid of offices, most lights on (warm desks, a few cool screens). */
function windowTexture(cols: number, rows: number, seed: number) {
  const canvas = document.createElement("canvas");
  canvas.width = cols * 48;
  canvas.height = rows * 64;
  const ctx = canvas.getContext("2d")!;
  const rand = rng(seed);
  ctx.fillStyle = "#1b2436";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * 48 + 4;
      const y = r * 64 + 8;
      const lit = rand();
      const g = ctx.createLinearGradient(0, y, 0, y + 52);
      if (lit < 0.62) {
        g.addColorStop(0, "#ffe2a8");
        g.addColorStop(1, "#f2a85a");
      } else if (lit < 0.82) {
        g.addColorStop(0, "#d6e6ff");
        g.addColorStop(1, "#6f93e8");
      } else {
        g.addColorStop(0, "#2c3a56");
        g.addColorStop(1, "#202b42");
      }
      ctx.fillStyle = g;
      ctx.fillRect(x, y, 40, 50);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** The modern IT office: glass block with lit floors, a white annexe, solar roof and a glowing brand band. */
function Office() {
  const { main, annexe } = useMemo(() => {
    const glass = (map: THREE.Texture) =>
      new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: "#ffffff", emissiveIntensity: 0.75, roughness: 0.2, metalness: 0.5 });
    const roof = new THREE.MeshStandardMaterial({ color: "#c9c4ba", roughness: 0.9 });
    const front = glass(windowTexture(12, 4, 3));
    const side = glass(windowTexture(7, 4, 8));
    const white = glass(windowTexture(5, 2, 21));
    return { main: [side, side, roof, roof, front, front], annexe: [white, white, roof, roof, white, white] };
  }, []);
  const { x, z, w, d, h } = OFFICE;
  return (
    <group position={[x, 0, z]}>
      {/* Paved forecourt. */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.08, 1.5]} receiveShadow>
        <planeGeometry args={[w + 8, d + 9]} />
        <meshStandardMaterial color="#b9ad98" roughness={0.95} />
      </mesh>
      <mesh position={[0, h / 2, 0]} material={main} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
      </mesh>
      {/* Concrete floor plates between the glass. */}
      {[2, 4, 6].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <boxGeometry args={[w + 0.3, 0.22, d + 0.3]} />
          <meshStandardMaterial color="#e7e2d8" roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, h + 0.35, 0]} castShadow>
        <boxGeometry args={[w + 0.4, 0.7, d + 0.4]} />
        <meshStandardMaterial color="#ece8df" roughness={0.8} />
      </mesh>
      {/* Brand light band around the crown. */}
      <mesh position={[0, h + 0.35, d / 2 + 0.22]}>
        <boxGeometry args={[w + 0.42, 0.16, 0.04]} />
        <meshBasicMaterial color={BRAND.blueLight} toneMapped={false} />
      </mesh>
      <mesh position={[w / 2 + 0.22, h + 0.35, 0]}>
        <boxGeometry args={[0.04, 0.16, d + 0.42]} />
        <meshBasicMaterial color={BRAND.pink} toneMapped={false} />
      </mesh>
      {/* Rooftop solar array. */}
      {Array.from({ length: 8 }, (_, i) => (
        <mesh key={i} position={[-w / 2 + 2 + (i % 4) * 3.6, h + 1.05, i < 4 ? -2 : 1.6]} rotation-x={-0.45} castShadow>
          <boxGeometry args={[3, 0.08, 1.9]} />
          <meshStandardMaterial color="#1d3170" roughness={0.25} metalness={0.7} />
        </mesh>
      ))}
      {/* White annexe. */}
      <mesh position={[-w / 2 - 3, 2.5, -1]} material={annexe} castShadow receiveShadow>
        <boxGeometry args={[6, 5, 7]} />
      </mesh>
      {/* Entrance canopy and lit lobby. */}
      <mesh position={[1.5, 3, d / 2 + 1.4]} castShadow>
        <boxGeometry args={[6, 0.25, 2.8]} />
        <meshStandardMaterial color="#f1ede6" roughness={0.6} />
      </mesh>
      <mesh position={[1.5, 1.4, d / 2 + 0.03]}>
        <boxGeometry args={[4.2, 2.6, 0.05]} />
        <meshBasicMaterial color="#ffe0a6" toneMapped={false} />
      </mesh>
      <pointLight position={[1.5, 2, d / 2 + 3]} color="#ffc98a" intensity={30} distance={16} decay={2} />
    </group>
  );
}

const arcVertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
const arcFragment = /* glsl */ `
  uniform float uTime; uniform float uOff; uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float t = fract(uTime * 0.16 + uOff - vUv.x);
    float pulse = pow(1.0 - t, 9.0);
    float a = (0.16 + pulse * 1.6) * smoothstep(0.0, 0.05, vUv.x) * smoothstep(1.0, 0.7, vUv.x);
    gl_FragColor = vec4(uColor * (0.7 + pulse * 2.2), a);
  }
`;

/** Data arcs from the office roof to our offices beyond the horizon, plus data motes rising from the roof. */
function DataLinks({ narrow }: { narrow: boolean }) {
  const arcs = useMemo(() => {
    const start = new THREE.Vector3(OFFICE.x, OFFICE.h + 1.2, OFFICE.z);
    const targets: [THREE.Vector3, string, number][] = [
      [new THREE.Vector3(-150, 40, -260), BRAND.blueLight, 0],
      [new THREE.Vector3(60, 55, -300), BRAND.pink, 0.33],
      [new THREE.Vector3(220, 35, -180), BRAND.blueSoft, 0.66],
    ];
    return targets.map(([end, color, off]) => {
      const mid = start.clone().lerp(end, 0.35).setY(Math.max(start.y, end.y) + 38);
      const geo = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(start, mid, end), 120, 0.22, 6, false);
      const mat = new THREE.ShaderMaterial({
        vertexShader: arcVertex,
        fragmentShader: arcFragment,
        uniforms: { uTime, uOff: { value: off }, uColor: { value: new THREE.Color(color) } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      return { geo, mat, key: color };
    });
  }, []);

  const motes = useMemo(() => {
    const n = narrow ? 140 : 260;
    const rand = rng(17);
    const pos = new Float32Array(n * 3);
    const seed = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = OFFICE.x + (rand() - 0.5) * OFFICE.w;
      pos[i * 3 + 1] = rand() * 16;
      pos[i * 3 + 2] = OFFICE.z + (rand() - 0.5) * OFFICE.d;
      seed[i] = rand();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime, uBase: { value: OFFICE.h + 1 }, uA: { value: new THREE.Color(BRAND.blueSoft) }, uB: { value: new THREE.Color(BRAND.pink) } },
      vertexShader: /* glsl */ `
        uniform float uTime; uniform float uBase; attribute float aSeed; varying float vSeed; varying float vFade;
        void main() {
          vSeed = aSeed;
          float y = mod(position.y + uTime * (0.8 + aSeed * 1.4), 16.0);
          vFade = smoothstep(0.0, 1.5, y) * (1.0 - smoothstep(10.0, 16.0, y));
          vec3 p = vec3(position.x + sin(uTime * 0.7 + aSeed * 20.0) * 0.4, uBase + y, position.z);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = (1.0 + aSeed * 1.6) * (70.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uA; uniform vec3 uB; varying float vSeed; varying float vFade;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d) * vFade;
          gl_FragColor = vec4(mix(uA, uB, step(0.7, vSeed)) * 1.6, a);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { geo, mat };
  }, [narrow]);

  return (
    <group>
      {arcs.map((a) => (
        <mesh key={a.key} geometry={a.geo} material={a.mat} frustumCulled={false} />
      ))}
      <points geometry={motes.geo} material={motes.mat} frustumCulled={false} />
    </group>
  );
}

const SHIRTS = ["#e11d48", "#f59e0b", "#2547ea", "#0d9488", "#f472b6", "#fde68a", "#7c3aed", "#ffffff", "#16a34a", "#ea580c"];

/**
 * The idea behind the company: people from the village walk to work at the IT office.
 * Each walker leaves a house (or comes up the road), crosses the forecourt and enters the lobby, on a loop.
 */
function People({ narrow }: { narrow: boolean }) {
  const bodies = useRef<THREE.InstancedMesh>(null);
  const heads = useRef<THREE.InstancedMesh>(null);
  const walkers = useMemo(() => {
    const rand = rng(41);
    const door = new THREE.Vector2(OFFICE.x + 1.5, OFFICE.z + OFFICE.d / 2 + 1);
    const routes: THREE.Vector2[][] = [];
    HOUSES.forEach(([x, z, , d], i) => {
      if (narrow && i % 2) return;
      const gate = new THREE.Vector2(x < OFFICE.x ? OFFICE.x - 11 : OFFICE.x + 11, -2.5 + rand());
      routes.push([new THREE.Vector2(x, z + d / 2 + 0.6), gate, door]);
    });
    for (let i = 0; i < (narrow ? 4 : 8); i++) {
      const off = (rand() - 0.5) * 1.6;
      routes.push([new THREE.Vector2(roadX(32) + off, 32), new THREE.Vector2(roadX(4) + off, 4), door]);
    }
    return routes.map((pts) => {
      const lens = pts.slice(1).map((pt, i) => pt.distanceTo(pts[i]));
      const total = lens.reduce((a, b) => a + b, 0);
      return { pts, lens, total, phase: rand(), speed: 1.1 + rand() * 0.5, tall: 0.92 + rand() * 0.2 };
    });
  }, [narrow]);

  useFrame(() => {
    const b = bodies.current;
    const h = heads.current;
    if (!b || !h) return;
    const t = uTime.value;
    walkers.forEach((w, i) => {
      const u = (t * w.speed / w.total + w.phase) % 1;
      let dist = u * w.total;
      let seg = 0;
      while (seg < w.lens.length - 1 && dist > w.lens[seg]) dist -= w.lens[seg++];
      const a = w.pts[seg];
      const c = w.pts[seg + 1];
      const f = dist / w.lens[seg];
      const x = a.x + (c.x - a.x) * f;
      const z = a.y + (c.y - a.y) * f;
      // Step out of the doorway at the start, step into the lobby at the end.
      const s = Math.min(1, u * 40, (1 - u) * 40) * w.tall;
      const bob = Math.abs(Math.sin(t * 7 + i)) * 0.07;
      Q.setFromEuler(E.set(0, Math.atan2(c.x - a.x, c.y - a.y), 0));
      b.setMatrixAt(i, M.compose(P.set(x, 0.1 + bob + 0.67 * s, z), Q, S.set(s, s, s)));
      h.setMatrixAt(i, M.compose(P.set(x, 0.1 + bob + 1.52 * s, z), Q, S.set(s, s, s)));
      if (!b.instanceColor || !b.userData.painted) b.setColorAt(i, C.set(SHIRTS[i % SHIRTS.length]));
    });
    b.userData.painted = true;
    b.instanceMatrix.needsUpdate = true;
    h.instanceMatrix.needsUpdate = true;
    if (b.instanceColor) b.instanceColor.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={bodies} key={`b${walkers.length}`} args={[undefined, undefined, walkers.length]} castShadow frustumCulled={false}>
        <capsuleGeometry args={[0.24, 0.85, 4, 10]} />
        <meshStandardMaterial roughness={0.8} />
      </instancedMesh>
      <instancedMesh ref={heads} key={`h${walkers.length}`} args={[undefined, undefined, walkers.length]} castShadow frustumCulled={false}>
        <sphereGeometry args={[0.2, 12, 10]} />
        <meshStandardMaterial color="#8a5a3c" roughness={0.7} />
      </instancedMesh>
    </group>
  );
}

/** A small flock of birds circling over the fields. */
function Birds({ still }: { still: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const birds = useMemo(() => {
    const rand = rng(29);
    return Array.from({ length: 7 }, (_, i) => ({ r: 20 + rand() * 10, h: 15 + rand() * 4, phase: i * 0.32, speed: 0.07 + rand() * 0.02 }));
  }, []);
  useFrame(() => {
    const g = ref.current;
    if (!g || still) return;
    const t = uTime.value;
    g.children.forEach((bird, i) => {
      const b = birds[i];
      const a = t * b.speed + b.phase;
      bird.position.set(Math.cos(a) * b.r - 4, b.h + Math.sin(t * 0.5 + i) * 0.6, Math.sin(a) * b.r * 0.55 - 6);
      bird.rotation.y = -a;
      const flap = Math.sin(t * 9 + i * 1.7) * 0.6;
      bird.children[0].rotation.z = flap;
      bird.children[1].rotation.z = -flap;
    });
  });
  return (
    <group ref={ref}>
      {birds.map((b) => (
        <group key={b.phase}>
          {[1, -1].map((side) => (
            <group key={side}>
              <mesh position={[side * 0.32, 0, 0]} rotation-x={-Math.PI / 2}>
                <planeGeometry args={[0.65, 0.16]} />
                <meshBasicMaterial color="#2a2018" side={THREE.DoubleSide} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}

/** Slow drift + pointer parallax; rises above the village as the page scrolls past the hero. */
function CameraRig({ still }: { still: boolean }) {
  useFrame(({ camera, pointer }, dt) => {
    const p = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    const t = uTime.value;
    const px = still ? 0 : pointer.x;
    const py = still ? 0 : pointer.y;
    const k = still ? 1 : 1 - Math.exp(-2.2 * dt);
    camera.position.x += (-2 + Math.sin(t * 0.04) * 2 + px * 2.4 - camera.position.x) * k;
    camera.position.y += (7.5 + p * 9 + py * 0.9 - camera.position.y) * k;
    camera.position.z += (45 - p * 8 - camera.position.z) * k;
    camera.lookAt(LOOK.set(-3 + px * 0.8, 4.5 + p * 1.5, -12));
  });
  return null;
}

function World({ still }: { still: boolean }) {
  const narrow = useThree((s) => s.size.width < 768);
  const sky = { sunPosition: SUN, turbidity: 8, rayleigh: 2.4, mieCoefficient: 0.006, mieDirectionalG: 0.86 } as const;
  return (
    <>
      <Clock still={still} />
      <CameraRig still={still} />
      <fogExp2 attach="fog" args={["#d7a27f", 0.0105]} />
      <Sky distance={4000} {...sky} />
      {/* Image-based light and water reflections from the same sky (rendered once, nothing downloaded). */}
      <Environment resolution={64} frames={1} far={5000} environmentIntensity={0.55}>
        <Sky distance={4000} {...sky} />
      </Environment>
      <hemisphereLight args={["#ffd8ae", "#3f4d2c", 0.5]} />
      <directionalLight
        position={SUN_DIR.clone().multiplyScalar(90).toArray()}
        color="#ffb27a"
        intensity={2.8}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-55}
        shadow-camera-right={55}
        shadow-camera-top={55}
        shadow-camera-bottom={-55}
        shadow-camera-near={10}
        shadow-camera-far={220}
        shadow-bias={-0.0004}
        shadow-normalBias={0.05}
      />
      <Terrain />
      <Paddy narrow={narrow} />
      <Palms narrow={narrow} />
      <Village />
      <Office />
      <People narrow={narrow} />
      <DataLinks narrow={narrow} />
      <Birds still={still} />
      {/* Fireflies and pollen drifting over the paddy at dusk. */}
      <Sparkles count={narrow ? 60 : 130} scale={[70, 3.5, 26]} position={[0, 1.6, 14]} size={3.2} speed={still ? 0 : 0.25} color="#ffd27a" opacity={0.85} />
    </>
  );
}

export default function VillageScene({ active, still }: SceneProps) {
  return (
    <Canvas
      // Track the pointer across the whole page (the hero copy sits on top of the canvas).
      eventSource={document.documentElement}
      eventPrefix="client"
      shadows="percentage"
      dpr={[1, 1.5]}
      camera={{ position: [-2, 7.5, 45], fov: 42, near: 0.5, far: 1200 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      frameloop={active && !still ? "always" : "demand"}
    >
      <World still={still} />
    </Canvas>
  );
}
