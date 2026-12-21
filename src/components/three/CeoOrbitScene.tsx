"use client";

import { Float, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import * as THREE from "three";

function LeadershipCore({ still }: { still: boolean }) {
  const outerRing = useRef<THREE.Mesh>(null);
  const midRing = useRef<THREE.Mesh>(null);
  const innerRing = useRef<THREE.Mesh>(null);
  const crystal = useRef<THREE.Mesh>(null);
  const wireGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.55, 0)), []);

  useFrame((_, dt) => {
    if (still) return;
    if (outerRing.current) {
      outerRing.current.rotation.z += dt * 0.22;
      outerRing.current.rotation.x = Math.PI / 2.5 + Math.sin(Date.now() * 0.0005) * 0.12;
    }
    if (midRing.current) {
      midRing.current.rotation.y -= dt * 0.34;
    }
    if (innerRing.current) {
      innerRing.current.rotation.x += dt * 0.42;
      innerRing.current.rotation.z -= dt * 0.28;
    }
    if (crystal.current) {
      crystal.current.rotation.y += dt * 0.3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 4, 5]} color="#22d3ee" intensity={32} />
      <pointLight position={[-5, -2, 3]} color="#f59e0b" intensity={24} />
      <pointLight position={[0, -4, -3]} color="#8b5cf6" intensity={18} />

      <Float speed={still ? 0 : 1.2} rotationIntensity={0.2} floatIntensity={0.35}>
        <group>
          {/* Faceted leadership crystal */}
          <mesh ref={crystal}>
            <octahedronGeometry args={[1.1, 0]} />
            <meshStandardMaterial
              color="#0b1f5e"
              emissive="#2547ea"
              emissiveIntensity={0.95}
              metalness={0.92}
              roughness={0.14}
              flatShading
            />
          </mesh>

          {/* Outer luminous wireframe cage */}
          <lineSegments geometry={wireGeo}>
            <lineBasicMaterial color="#22d3ee" transparent opacity={0.75} toneMapped={false} />
          </lineSegments>

          {/* Inner bright beacon */}
          <mesh>
            <sphereGeometry args={[0.38, 24, 24]} />
            <meshBasicMaterial color="#67e8f9" toneMapped={false} />
          </mesh>

          {/* Gyroscopic Rings: Vision (Cyan), Innovation (Amber), Community (Violet) */}
          <mesh ref={outerRing} rotation={[Math.PI / 2.5, 0.2, 0]}>
            <torusGeometry args={[2.55, 0.025, 12, 96]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.75} toneMapped={false} />
          </mesh>

          <mesh ref={midRing} rotation={[Math.PI / 3.2, -0.5, 0.6]}>
            <torusGeometry args={[2.05, 0.022, 12, 96]} />
            <meshBasicMaterial color="#f59e0b" transparent opacity={0.72} toneMapped={false} />
          </mesh>

          <mesh ref={innerRing} rotation={[0.4, 0.8, -0.4]}>
            <torusGeometry args={[1.65, 0.018, 12, 84]} />
            <meshBasicMaterial color="#a78bfa" transparent opacity={0.65} toneMapped={false} />
          </mesh>

          {/* Orbiting global nodes */}
          {[
            { pos: [2.55, 0, 0] as [number, number, number], col: "#22d3ee" },
            { pos: [-1.8, 1.35, 1.2] as [number, number, number], col: "#f59e0b" },
            { pos: [0.6, -1.75, 1.4] as [number, number, number], col: "#a78bfa" },
            { pos: [-0.8, 1.4, -1.8] as [number, number, number], col: "#34d399" },
          ].map((n, i) => (
            <mesh key={i} position={n.pos}>
              <sphereGeometry args={[0.11, 14, 12]} />
              <meshBasicMaterial color={n.col} toneMapped={false} />
            </mesh>
          ))}
        </group>
      </Float>

      <Sparkles count={75} scale={[9, 7, 6]} size={2.2} speed={still ? 0 : 0.25} color="#67e8f9" opacity={0.7} />
    </>
  );
}

const CeoCanvas = dynamic(
  () =>
    Promise.resolve(function InnerCeoCanvas({ active, still }: { active: boolean; still: boolean }) {
      return (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.2, 6.8], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
          frameloop={active && !still ? "always" : "demand"}
        >
          <LeadershipCore still={still} />
        </Canvas>
      );
    }),
  { ssr: false },
);

const RM = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const noop = () => () => {};
const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

export function CeoOrbitScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const still = useSyncExternalStore(subscribeRM, () => window.matchMedia(RM).matches, () => false);
  const webgl = useSyncExternalStore(noop, hasWebGL, () => false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-[22rem] w-full overflow-hidden rounded-[2rem] border border-white/15 bg-[radial-gradient(circle_at_50%_50%,rgba(37,71,234,0.22),rgba(5,8,17,0.92)_74%)] shadow-2xl shadow-black/40 sm:h-[27rem]">
      {webgl && visible ? (
        <CeoCanvas active={visible} still={still} />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.22),transparent_60%)]"
        />
      )}

      {/* Subtle corner labels inside the 3D stage */}
      <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-[#050811]/75 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-300 backdrop-blur-md">
        <span className="size-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
        Leadership · Vision · Impact
      </div>

      <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-slate-300">
        <span className="rounded-full border border-cyan-400/30 bg-[#050811]/75 px-3 py-1 text-cyan-200 backdrop-blur-md">
          Rasipuram HQ
        </span>
        <span className="rounded-full border border-amber-400/30 bg-[#050811]/75 px-3 py-1 text-amber-200 backdrop-blur-md">
          Chennai · Singapore · Canada
        </span>
      </div>
    </div>
  );
}
