"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

export type SceneProps = { active: boolean; still: boolean };

// Each scene is its own chunk, loaded only when it's about to scroll into view.
// (Add more scenes here once their files exist, e.g. hero: dynamic(() => import("./HeroScene"), { ssr: false }).)
const scenes = {
  network: dynamic(() => import("./NetworkScene"), { ssr: false }),
  village: dynamic(() => import("./village/VillageScene"), { ssr: false }),
};

const RM = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
let webglOk: boolean | undefined;
const hasWebGL = () => {
  if (webglOk === undefined) {
    try {
      const c = document.createElement("canvas");
      webglOk = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webglOk = false;
    }
  }
  return webglOk;
};
const noop = () => () => {};

/**
 * Lazy 3D canvas slot.
 * - Loads three.js only when the slot is near the viewport; pauses rendering when off screen.
 * - Renders a still frame for prefers-reduced-motion; shows `fallback` without WebGL.
 * - Decorative: hidden from assistive tech (all content is in the HTML).
 */
export function Scene3D({ scene, className = "", fallback }: { scene: keyof typeof scenes; className?: string; fallback?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useSyncExternalStore(subscribeRM, () => window.matchMedia(RM).matches, () => false);
  const webgl = useSyncExternalStore(noop, hasWebGL, () => false);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setNear(true);
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Comp = scenes[scene];
  return (
    <div ref={ref} aria-hidden className={className}>
      {(!webgl || !near) && fallback}
      {webgl && near && <Comp active={visible} still={still} />}
    </div>
  );
}
