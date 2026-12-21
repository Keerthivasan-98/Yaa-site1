"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/** Deterministic PRNG so scenes look identical on every load (and stay pure for React). */
export function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const BRAND = {
  ink: "#0b1440",
  blue: "#2547ea",
  blueLight: "#608bfa",
  blueSoft: "#93b4fd",
  magenta: "#db2777",
  pink: "#f472b6",
};

/**
 * Studio lighting for glossy/glass materials, built from light panels in the scene itself
 * (no HDR file download). Blue key from the left, magenta from the right, white strip on top.
 */
export function Studio() {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 5, -2]} scale={[10, 2, 1]} rotation-x={Math.PI / 2} />
      <Lightformer form="rect" intensity={6} color={BRAND.blue} position={[-5, 1, 1]} scale={[3, 6, 1]} rotation-y={Math.PI / 2} />
      <Lightformer form="rect" intensity={5} color={BRAND.magenta} position={[5, -1, 1]} scale={[3, 6, 1]} rotation-y={-Math.PI / 2} />
      <Lightformer form="ring" intensity={3} color={BRAND.blueSoft} position={[0, 0, 7]} scale={3} />
    </Environment>
  );
}

/**
 * A slowly turning network: points on a shell, linked to near neighbours.
 * Reads as "connected systems" behind the hero and page banners.
 */
export function NetworkCloud({
  count = 90,
  radius = 3.6,
  link = 1.5,
  spin = 0.04,
  still = false,
  flat = 1,
  color = BRAND.blueLight,
  opacity = 0.28,
}: {
  count?: number;
  radius?: number;
  /** Max distance between linked points. */
  link?: number;
  spin?: number;
  still?: boolean;
  /** Squash on Z (0..1) for a wide field. */
  flat?: number;
  color?: string;
  opacity?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const { points, lines } = useMemo(() => {
    const rand = seeded(7);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const u = rand() * 2 - 1;
      const t = rand() * Math.PI * 2;
      const r = radius * (0.75 + rand() * 0.25);
      const s = Math.sqrt(1 - u * u);
      pts.push(new THREE.Vector3(r * s * Math.cos(t), r * u, r * s * Math.sin(t) * flat));
    }
    const seg: number[] = [];
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++)
        if (pts[i].distanceTo(pts[j]) < link) seg.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
    const pGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    return { points: pGeo, lines: lGeo };
  }, [count, radius, link, flat]);

  useFrame((_, dt) => {
    if (still || !ref.current) return;
    ref.current.rotation.y += dt * spin;
    ref.current.rotation.x += dt * spin * 0.3;
  });

  return (
    <group ref={ref}>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color={color} transparent opacity={opacity} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
      <points geometry={points}>
        <pointsMaterial color={BRAND.blueSoft} size={0.06} sizeAttenuation transparent opacity={0.9} depthWrite={false} />
      </points>
    </group>
  );
}

/** Eases a group toward the pointer for gentle parallax. */
export function PointerRig({ children, still, strength = 0.25 }: { children: React.ReactNode; still: boolean; strength?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ pointer }, dt) => {
    if (still || !ref.current) return;
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, pointer.x * strength, 3, dt);
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, -pointer.y * strength * 0.6, 3, dt);
  });
  return <group ref={ref}>{children}</group>;
}
