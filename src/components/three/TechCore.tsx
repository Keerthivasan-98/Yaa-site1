"use client";

import { useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { seeded } from "./parts";

/*
 * Soft daylight 3D clay atmosphere floating behind the entire website.
 * Rounded toy-like clouds and smooth matte pastel tokens (capsules, rounded spheres, torus rings)
 * drifting calmly with pointer parallax and scroll depth — replacing the dark cyberpunk wireframe ball.
 */

const pointer = new THREE.Vector2();
if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => pointer.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1)),
    { passive: true },
  );
}

const COLORS = ["#60a5fa", "#fbbf24", "#34d399", "#93c5fd", "#fb7185", "#a78bfa", "#ffffff"];

function SoftCloud({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.9, 18, 14]} />
        <meshStandardMaterial color="#ffffff" roughness={0.92} metalness={0} />
      </mesh>
      <mesh position={[-0.72, -0.18, 0.08]}>
        <sphereGeometry args={[0.62, 16, 12]} />
        <meshStandardMaterial color="#f5faff" roughness={0.92} metalness={0} />
      </mesh>
      <mesh position={[0.74, -0.14, -0.04]}>
        <sphereGeometry args={[0.68, 16, 12]} />
        <meshStandardMaterial color="#f5faff" roughness={0.92} metalness={0} />
      </mesh>
      <mesh position={[0.2, 0.35, -0.1]}>
        <sphereGeometry args={[0.55, 16, 12]} />
        <meshStandardMaterial color="#ffffff" roughness={0.92} metalness={0} />
      </mesh>
    </group>
  );
}

export function TechCore({ progress, still }: { progress: MotionValue<number>; still: boolean }) {
  const worldRef = useRef<THREE.Group>(null);
  const itemsRef = useRef<THREE.Group>(null);
  const narrow = useThree((s) => s.size.width < 768);

  const tokens = useMemo(() => {
    const rand = seeded(42);
    const count = narrow ? 14 : 24;
    return Array.from({ length: count }, (_, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (3.6 + rand() * 7.5);
      const y = (rand() - 0.5) * 10;
      const z = -6 + rand() * 5.5;
      const s = 0.18 + rand() * 0.28;
      const kind = i % 3;
      const color = COLORS[i % COLORS.length];
      return { x, y, z, s, kind, color, phase: rand() * Math.PI * 2, speed: 0.35 + rand() * 0.45 };
    });
  }, [narrow]);

  useFrame(({ camera, clock }, dt) => {
    const step = Math.min(dt, 0.1);
    const p = progress.get();
    const k = still ? 100 : 2.2;
    const t = clock.elapsedTime;

    if (worldRef.current) {
      worldRef.current.position.y = THREE.MathUtils.damp(worldRef.current.position.y, p * 3.8, k, step);
      worldRef.current.rotation.y = THREE.MathUtils.damp(worldRef.current.rotation.y, pointer.x * 0.08, k, step);
      worldRef.current.rotation.x = THREE.MathUtils.damp(worldRef.current.rotation.x, -pointer.y * 0.05, k, step);
    }

    if (itemsRef.current && !still) {
      itemsRef.current.children.forEach((child, i) => {
        const tk = tokens[i];
        child.position.y = tk.y + Math.sin(t * tk.speed + tk.phase) * 0.35;
        child.rotation.x += step * 0.22 * (i % 2 === 0 ? 1 : -1);
        child.rotation.y += step * 0.28;
      });
    }

    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.45, k, step);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.25, k, step);
    camera.lookAt(0, 0, -2);
  });

  return (
    <>
      <ambientLight intensity={1.15} color="#fff9ef" />
      <directionalLight position={[6, 9, 6]} intensity={1.3} color="#fff3d6" />
      <directionalLight position={[-6, 3, -2]} intensity={0.6} color="#bae6fd" />
      <group ref={worldRef}>
        <SoftCloud position={[-6.8, 3.2, -9]} scale={1.15} />
        <SoftCloud position={[7.4, 2.2, -10.5]} scale={1.35} />
        <SoftCloud position={[-5.2, -3.5, -11]} scale={0.95} />
        <SoftCloud position={[6.1, -4.2, -9.5]} scale={1.1} />

        <group ref={itemsRef}>
          {tokens.map((tk, idx) => (
            <mesh key={idx} position={[tk.x, tk.y, tk.z]} scale={tk.s}>
              {tk.kind === 0 && <sphereGeometry args={[1, 20, 16]} />}
              {tk.kind === 1 && <capsuleGeometry args={[0.55, 0.9, 8, 16]} />}
              {tk.kind === 2 && <torusGeometry args={[0.75, 0.28, 14, 28]} />}
              <meshStandardMaterial color={tk.color} roughness={0.42} metalness={0.05} />
            </mesh>
          ))}
        </group>
      </group>
    </>
  );
}
