"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import * as THREE from "three";

export interface TechGroup {
  group: string;
  items: string;
}

const GROUP_COLORS = ["#2547ea", "#10b981", "#f59e0b", "#0ea5e9", "#f43f5e"];

interface OrbitNode {
  name: string;
  groupIdx: number;
  color: string;
  position: [number, number, number];
}

function buildNodes(groups: TechGroup[]): OrbitNode[] {
  const nodes: OrbitNode[] = [];
  const all: { name: string; groupIdx: number }[] = [];
  groups.forEach((g, gi) => {
    g.items.split(/,\s*/).forEach((item) => {
      const clean = item.trim();
      if (clean) all.push({ name: clean, groupIdx: gi });
    });
  });

  const n = Math.max(1, all.length);
  const golden = Math.PI * (3 - Math.sqrt(5));
  all.forEach((item, i) => {
    const y = 1 - (i / Math.max(1, n - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const rad = 3.25;
    nodes.push({
      name: item.name,
      groupIdx: item.groupIdx,
      color: GROUP_COLORS[item.groupIdx % GROUP_COLORS.length],
      position: [Math.cos(theta) * r * rad, y * 2.1, Math.sin(theta) * r * rad],
    });
  });
  return nodes;
}

/**
 * Creates a crisp rounded white pill texture directly in Canvas2D for a native Three.js <sprite>.
 * Eliminates @react-three/drei <Html> portals completely, fixing the React 19 synchronous unmount error permanently.
 */
function createPillLabelTexture(label: string, accent: string): THREE.CanvasTexture {
  const font = "700 28px system-ui, -apple-system, sans-serif";
  const measureCanvas = document.createElement("canvas");
  const mctx = measureCanvas.getContext("2d")!;
  mctx.font = font;
  const textWidth = Math.ceil(mctx.measureText(label).width);

  const padX = 28;
  const h = 58;
  const w = Math.max(96, textWidth + padX * 2);

  const canvas = document.createElement("canvas");
  canvas.width = w * 2;
  canvas.height = h * 2;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(2, 2);

  // Soft shadow
  ctx.shadowColor = "rgba(19, 34, 64, 0.22)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;

  // Rounded white pill background
  const r = (h - 10) / 2;
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = `${accent}88`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(5, 5, w - 10, h - 10, r);
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.stroke();

  // Crisp colored text
  ctx.font = font;
  ctx.fillStyle = accent;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, w / 2, h / 2 + 1);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function PillSprite({
  name,
  color,
  highlighted,
}: {
  name: string;
  color: string;
  highlighted: boolean;
}) {
  const tex = useMemo(() => createPillLabelTexture(name, color), [name, color]);
  useEffect(() => {
    return () => {
      tex.dispose();
    };
  }, [tex]);

  const aspect = tex.image.width / Math.max(1, tex.image.height);
  const scaleH = 0.42;
  return (
    <sprite position={[0, 0.48, 0]} scale={[scaleH * aspect, scaleH, 1]}>
      <spriteMaterial map={tex} transparent opacity={highlighted ? 1 : 0.25} depthWrite={false} />
    </sprite>
  );
}

function EcosystemScene({
  nodes,
  activeGroup,
  still,
}: {
  nodes: OrbitNode[];
  activeGroup: number | null;
  still: boolean;
}) {
  const orbitRef = useRef<THREE.Group>(null);
  const lineGeo = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      pts.push(0, 0, 0, ...nodes[i].position);
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].groupIdx === nodes[j].groupIdx) {
          pts.push(...nodes[i].position, ...nodes[j].position);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, [nodes]);

  useEffect(() => {
    return () => {
      lineGeo.dispose();
    };
  }, [lineGeo]);

  useFrame((_, dt) => {
    if (!still && orbitRef.current) {
      orbitRef.current.rotation.y += dt * 0.14;
    }
  });

  return (
    <>
      <ambientLight intensity={1.1} color="#fffaf0" />
      <directionalLight position={[5, 7, 6]} color="#ffffff" intensity={1.45} />
      <directionalLight position={[-5, -2, 3]} color="#bae6fd" intensity={0.75} />

      <group ref={orbitRef}>
        <mesh>
          <sphereGeometry args={[0.78, 32, 24]} />
          <meshStandardMaterial color="#2547ea" roughness={0.28} metalness={0.08} />
        </mesh>
        <mesh rotation={[0.45, 0.2, 0.35]}>
          <torusGeometry args={[1.18, 0.08, 16, 48]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.35} metalness={0.08} />
        </mesh>
        <mesh rotation={[-0.65, 0.5, 0.2]}>
          <torusGeometry args={[1.48, 0.055, 14, 48]} />
          <meshStandardMaterial color="#34d399" roughness={0.35} metalness={0.08} />
        </mesh>

        <lineSegments geometry={lineGeo}>
          <lineBasicMaterial color="#60a5fa" transparent opacity={0.35} />
        </lineSegments>

        <mesh rotation={[Math.PI / 2.18, 0.2, 0]}>
          <torusGeometry args={[3.25, 0.025, 10, 96]} />
          <meshStandardMaterial color="#93c5fd" transparent opacity={0.55} roughness={0.5} />
        </mesh>

        {nodes.map((node, idx) => {
          const highlighted = activeGroup === null || activeGroup === node.groupIdx;
          return (
            <Float key={node.name} speed={still ? 0 : 1.05} rotationIntensity={0.2} floatIntensity={0.22}>
              <group position={node.position}>
                <mesh scale={highlighted ? 1 : 0.58}>
                  {idx % 2 === 0 ? (
                    <sphereGeometry args={[0.24, 20, 16]} />
                  ) : (
                    <capsuleGeometry args={[0.15, 0.16, 8, 14]} />
                  )}
                  <meshStandardMaterial
                    color={node.color}
                    roughness={0.3}
                    metalness={0.06}
                    transparent
                    opacity={highlighted ? 1 : 0.35}
                  />
                </mesh>
                <PillSprite name={node.name} color={node.color} highlighted={highlighted} />
              </group>
            </Float>
          );
        })}
      </group>
    </>
  );
}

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

export function TechEcosystem({ groups }: { groups: TechGroup[] }) {
  const [activeGroup, setActiveGroup] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const still = useSyncExternalStore(subscribeRM, () => window.matchMedia(RM).matches, () => false);
  const webgl = useSyncExternalStore(noop, hasWebGL, () => false);
  const nodes = useMemo(() => buildNodes(groups), [groups]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "220px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveGroup(null)}
          className={`cursor-pointer rounded-full border-2 px-4 py-1.5 text-xs font-bold transition ${
            activeGroup === null
              ? "border-brand-600 bg-brand-600 text-white shadow-[0_8px_18px_-8px_rgba(37,71,234,0.65)]"
              : "border-white bg-white/85 text-ink/75 shadow-sm hover:border-brand-200 hover:text-brand-700"
          }`}
        >
          All Stack
        </button>
        {groups.map((g, i) => {
          const color = GROUP_COLORS[i % GROUP_COLORS.length];
          const isSelected = activeGroup === i;
          return (
            <button
              key={g.group}
              type="button"
              onClick={() => setActiveGroup(isSelected ? null : i)}
              className="flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-1.5 text-xs font-bold shadow-sm transition"
              style={{
                borderColor: isSelected ? color : "rgba(255,255,255,0.95)",
                backgroundColor: isSelected ? color : "rgba(255,255,255,0.88)",
                color: isSelected ? "#ffffff" : "#132240",
              }}
            >
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: isSelected ? "#ffffff" : color }}
              />
              {g.group}
            </button>
          );
        })}
      </div>

      <div className="clay-card relative h-[23rem] w-full overflow-hidden rounded-[2.25rem] bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#e4f0fc_65%,#d8ebfb_100%)] sm:h-[27rem]">
        {mounted && webgl && visible ? (
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.5, 8.9], fov: 44 }}
            gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
            frameloop={still ? "demand" : "always"}
          >
            <EcosystemScene nodes={nodes} activeGroup={activeGroup} still={still} />
          </Canvas>
        ) : (
          <div className="flex h-full flex-wrap content-center justify-center gap-2.5 p-8">
            {nodes.map((node) => (
              <span
                key={node.name}
                className="rounded-full border-2 bg-white px-3.5 py-1 text-xs font-bold shadow-sm"
                style={{ color: node.color, borderColor: `${node.color}40` }}
              >
                {node.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
