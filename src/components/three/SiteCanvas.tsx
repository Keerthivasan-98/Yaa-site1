"use client";

import { Canvas } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import { TechCore } from "./TechCore";

/** The WebGL canvas for the fixed site backdrop. Loaded client-side only (see SiteBackdrop). */
export default function SiteCanvas({ progress, still }: { progress: MotionValue<number>; still: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 9], fov: 45, near: 0.1, far: 80 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      // Reduced motion: draw one still frame.
      frameloop={still ? "demand" : "always"}
    >
      <TechCore progress={progress} still={still} />
    </Canvas>
  );
}
