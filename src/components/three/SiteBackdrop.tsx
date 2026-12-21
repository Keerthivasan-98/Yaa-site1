"use client";

import { motion, useScroll, useTransform } from "motion/react";
import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const SiteCanvas = dynamic(() => import("./SiteCanvas"), { ssr: false });

const RM = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const none = () => () => {};
const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

/**
 * Fixed sunlit 3D clay-atmosphere backdrop behind every page.
 * Soft pastel sky clouds, floating rounded geometric tokens, gentle mouse & scroll parallax.
 */
export function SiteBackdrop() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.14, 1], [0.7, 0.42, 0.35]);
  const still = useSyncExternalStore(subscribeRM, () => window.matchMedia(RM).matches, () => false);
  const webgl = useSyncExternalStore(none, hasWebGL, () => false);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(62%_48%_at_18%_12%,rgba(255,235,190,0.55),transparent_70%),radial-gradient(55%_46%_at_86%_22%,rgba(167,213,255,0.58),transparent_68%),radial-gradient(50%_45%_at_55%_90%,rgba(167,243,208,0.4),transparent_70%)]" />
      <div className="bg-dots-soft absolute inset-0 opacity-60 [mask-image:radial-gradient(75%_65%_at_50%_40%,#000,transparent)]" />
      {webgl && (
        <motion.div style={{ opacity }} className="scene-fade absolute inset-0">
          <SiteCanvas progress={scrollYProgress} still={still} />
        </motion.div>
      )}
    </div>
  );
}
