"use client";

import { ArrowLeft } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const DURATION_MS = 2800;

/**
 * Initial page-load welcome splash (clean, zero extra text):
 * - Left side: ONLY the Yaa Creations logo plaque with sparkles & shine sweep
 * - Right side: Realistic Pixar-style 3D cartoon man gesturing left toward the logo
 */
export function LogoIntroLoader() {
  const pathname = usePathname();
  const hasShownRef = useRef(false);
  const [show, setShow] = useState(pathname === "/");

  useEffect(() => {
    if (pathname !== "/" || hasShownRef.current) return;
    if (typeof window === "undefined") return;

    const timer = window.setTimeout(() => {
      hasShownRef.current = true;
      setShow(false);
    }, DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  const dismiss = () => {
    hasShownRef.current = true;
    setShow(false);
  };

  const sparks = [
    { x: -115, y: -85, color: "#f59e0b", size: 14, delay: 0.25 },
    { x: 115, y: -80, color: "#2547ea", size: 16, delay: 0.32 },
    { x: -135, y: 12, color: "#10b981", size: 12, delay: 0.38 },
    { x: 135, y: 18, color: "#f43f5e", size: 14, delay: 0.35 },
    { x: 0, y: -105, color: "#0ea5e9", size: 12, delay: 0.4 },
    { x: -95, y: 78, color: "#fbbf24", size: 12, delay: 0.42 },
  ];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="dialog"
          aria-label="Yaa Creations"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%", transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_35%,#ffffff_0%,#e2f1ff_52%,#cce5fe_100%)] px-6 py-10"
        >
          {/* Soft ambient pastel glows */}
          <div aria-hidden className="pointer-events-none absolute -left-20 -top-24 size-96 rounded-full bg-amber-200/55 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-20 size-96 rounded-full bg-emerald-200/45 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-200/40 blur-3xl" />

          {/* Minimal Skip button */}
          <button
            type="button"
            onClick={dismiss}
            aria-label="Skip intro"
            className="clay-pill absolute right-5 top-5 z-30 cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold text-ink/75 transition hover:text-brand-700"
          >
            Skip
          </button>

          {/* Split Showcase: LEFT = Logo Only (no text) | RIGHT = Realistic 3D Cartoon Man */}
          <div className="relative z-10 grid w-full max-w-4xl items-center gap-6 sm:grid-cols-[1.05fr_auto_0.95fr] sm:gap-8">
            {/* LEFT SIDE: ONLY the Yaa Creations Logo */}
            <div className="relative flex items-center justify-center">
              {sparks.map((s, i) => (
                <motion.span
                  key={i}
                  aria-hidden
                  initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    scale: [0, 1.25, 1, 0.5],
                    x: s.x,
                    y: s.y,
                    rotate: [0, 60, 120],
                  }}
                  transition={{ duration: 1.8, delay: s.delay, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute left-1/2 top-1/2 rounded-full shadow-md"
                  style={{ width: s.size, height: s.size, backgroundColor: s.color }}
                />
              ))}

              <motion.div
                initial={{ opacity: 0, x: -55, scale: 0.72 }}
                animate={{ opacity: 1, x: 0, scale: [0.72, 1.06, 1] }}
                transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="clay-card relative overflow-hidden rounded-[2.25rem] border-[3px] border-white px-9 py-7 shadow-[0_30px_64px_-20px_rgba(37,71,234,0.42)] sm:px-12 sm:py-9"
              >
                <motion.span
                  aria-hidden
                  initial={{ x: "-140%" }}
                  animate={{ x: "280%" }}
                  transition={{ duration: 1.15, delay: 0.85, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 w-20 skew-x-[-20deg] bg-linear-to-r from-transparent via-white/85 to-transparent"
                />
                <Image
                  src="/logo-transparent.png"
                  alt="Yaa Creations"
                  width={290}
                  height={90}
                  priority
                  className="h-20 w-auto object-contain sm:h-24"
                />
              </motion.div>
            </div>

            {/* Animated pointer arrow from man → logo */}
            <motion.div
              aria-hidden
              initial={{ opacity: 0, scale: 0.5, x: 12 }}
              animate={{ opacity: 1, scale: 1, x: [0, -8, 0] }}
              transition={{
                opacity: { delay: 0.35, duration: 0.35 },
                scale: { delay: 0.35, duration: 0.4 },
                x: { repeat: Infinity, duration: 1.1, delay: 0.55, ease: "easeInOut" },
              }}
              className="mx-auto hidden size-12 place-items-center rounded-full border-2 border-white bg-linear-to-br from-mango-400 to-mango-500 text-white shadow-[0_12px_24px_-8px_rgba(245,158,11,0.65)] sm:grid"
            >
              <ArrowLeft className="size-6 stroke-[3]" />
            </motion.div>

            {/* RIGHT SIDE: Realistic Pixar-style 3D Cartoon Man naturally gesturing left toward the logo */}
            <motion.div
              initial={{ opacity: 0, x: 70, scale: 0.88 }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
                y: [0, -8, 0],
              }}
              transition={{
                opacity: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                x: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                y: { repeat: Infinity, duration: 2.2, delay: 0.65, ease: "easeInOut" },
              }}
              className="mx-auto w-full max-w-[18.5rem] sm:max-w-[21rem]"
            >
              <div className="clay-card relative overflow-hidden rounded-[2.5rem] border-[3px] border-white bg-[linear-gradient(145deg,#e8f3fe_0%,#fff6e6_100%)] p-2.5 shadow-[0_30px_64px_-22px_rgba(37,71,234,0.34)]">
                <div className="relative aspect-square w-full overflow-hidden rounded-[2rem]">
                  <Image
                    src="/media/cartoon/ceo-character.jpg"
                    alt="3D realistic cartoon presenter gesturing toward the Yaa Creations logo"
                    fill
                    priority
                    sizes="(min-width: 640px) 22rem, 80vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
