"use client";

import { Float, Sparkles } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { Suspense } from "react";
import { BRAND, NetworkCloud, PointerRig } from "./parts";
import type { SceneProps } from "./Scene3D";

/** Live 3D network field behind interior page banners (sits to the right of the title on desktop). */
function Field({ still }: { still: boolean }) {
  const { viewport } = useThree();
  const narrow = viewport.width < 7;
  return (
    <group position={[narrow ? 0 : viewport.width * 0.28, 0, 0]}>
      <PointerRig still={still} strength={0.35}>
        <Float speed={still ? 0 : 0.8} rotationIntensity={0.2} floatIntensity={0.4}>
          <NetworkCloud still={still} count={140} radius={4.2} link={1.25} spin={0.05} opacity={0.35} />
        </Float>
        <Sparkles count={40} scale={[10, 5, 4]} size={2} speed={still ? 0 : 0.3} color={BRAND.pink} opacity={0.7} />
      </PointerRig>
    </group>
  );
}

export default function NetworkScene({ active, still }: SceneProps) {
  return (
    <Canvas
      // Track the pointer across the whole page (text sits on top of the canvas).
      eventSource={document.documentElement}
      eventPrefix="client"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 9], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      frameloop={active && !still ? "always" : "demand"}
    >
      <Suspense fallback={null}>
        <Field still={still} />
      </Suspense>
    </Canvas>
  );
}
