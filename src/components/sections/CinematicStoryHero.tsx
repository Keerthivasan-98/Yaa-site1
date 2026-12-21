"use client";

import { ArrowDown, Box, Sparkles, X } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Stat } from "@/components/animate/Stat";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

const VillageScene = dynamic(() => import("@/components/three/village/VillageScene"), { ssr: false });

export interface HeroFact {
  text: string;
  highlight: string;
  label: string;
}

export interface CinematicStoryHeroProps {
  headline: string;
  text: string;
  cta: { label: string; href: string };
  facts: HeroFact[];
  videoSrc?: string;
  posterSrc?: string;
}

/**
 * Flagship 3D Realistic Cartoon Conceptual Hero.
 * Pairs our Pixar/Blender Rasipuram floating island diorama (with real mouse-driven 3D tilt & parallax)
 * with an optional live interactive React Three Fiber 3D Village Explorer toggle.
 */
export function CinematicStoryHero({ headline, text, cta, facts }: CinematicStoryHeroProps) {
  const [live3D, setLive3D] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 });
  const sy = useSpring(my, { stiffness: 120, damping: 18 });

  const tiltX = useTransform(sy, [-0.5, 0.5], [4, -4]);
  const tiltY = useTransform(sx, [-0.5, 0.5], [-5, 5]);
  const shiftX = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const shiftY = useTransform(sy, [-0.5, 0.5], [-10, 10]);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="story-hero"
      aria-labelledby="hero-heading"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative -mt-20 flex min-h-[90svh] w-full items-center overflow-hidden bg-[linear-gradient(180deg,#d8ecfd_0%,#eaf4fd_58%,#f4f8fd_100%)] pb-12 pt-28 sm:min-h-[94svh] sm:pt-32"
    >
      {/* Background Pixar/Blender 3D Floating Island Diorama (full-bleed right-framed sky) */}
      {!live3D && (
        <motion.div
          style={{ x: shiftX, y: shiftY, scale: 1.04 }}
          className="pointer-events-none absolute inset-0"
        >
          <Image
            src="/media/cartoon/hero-diorama.jpg"
            alt="Stylized 3D diorama of Yaa Creations software studio nestled in a green Tamil Nadu village with paddy fields, coconut palms, and glowing global data arcs"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_48%] sm:object-[68%_50%] lg:object-center"
          />
          {/* Subtle sky feather on the left so headline ink always stays razor sharp */}
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(232,244,253,0.92)_0%,rgba(232,244,253,0.72)_34%,rgba(232,244,253,0.12)_60%,transparent_80%),linear-gradient(180deg,rgba(216,236,253,0.35)_0%,transparent_22%,transparent_78%,rgba(244,248,253,0.95)_100%)]"
          />
        </motion.div>
      )}

      {/* Optional Live Interactive 3D WebGL Village Scene */}
      {live3D && (
        <div className="scene-fade absolute inset-0 z-0">
          <VillageScene active still={false} />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,248,236,0.72)_0%,rgba(255,248,236,0.28)_42%,transparent_68%),linear-gradient(180deg,rgba(232,244,253,0.3)_0%,transparent_25%,transparent_80%,rgba(244,248,253,0.95)_100%)]"
          />
        </div>
      )}

      {/* Floating playful 3D clay callout badges hovering near the diorama (desktop) */}
      {!live3D && (
        <motion.div
          aria-hidden
          style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 }}
          className="pointer-events-none absolute right-[6%] top-[24%] hidden lg:block"
        >
          <div className="clay-pill animate-bob flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-xs font-bold text-ink">
            <span className="grid size-7 place-items-center rounded-xl bg-paddy-500 text-white shadow-sm">
              <Sparkles className="size-3.5" />
            </span>
            <div>
              <p className="leading-none text-ink">Namakkal → 7 Countries</p>
              <p className="mt-0.5 text-[10px] font-medium text-ink/60">₹1.5 Cr Revenue · 26 Team · 7 Products</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Foreground Content */}
      <Container className="relative z-10 flex w-full flex-col justify-between gap-12">
        <div className="max-w-xl">
          <div className="clay-pill intro-fade inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700" style={{ "--d": "80ms" } as React.CSSProperties}>
            <span className="size-2.5 rounded-full bg-mango-500 shadow-[0_0_10px_#f59e0b]" />
            {siteConfig.name} · We Make IT Happen
          </div>

          <h1
            id="hero-heading"
            className="line-mask mt-5 text-[clamp(2.55rem,5.4vw,4.65rem)] font-extrabold leading-[1.03] tracking-[-0.032em] text-ink"
          >
            <span>{headline}</span>
          </h1>

          <p
            className="intro-fade mt-5 max-w-lg text-base font-medium leading-relaxed text-ink/80 sm:text-lg"
            style={{ "--d": "260ms" } as React.CSSProperties}
          >
            {text}
          </p>

          <div className="intro-fade mt-8 flex flex-wrap items-center gap-3.5" style={{ "--d": "380ms" } as React.CSSProperties}>
            <Link
              href={cta.href}
              className="clay-btn-primary inline-flex h-12.5 items-center rounded-full px-7.5 text-sm font-bold"
            >
              {cta.label}
            </Link>
            <a
              href="#products"
              className="clay-btn-soft inline-flex h-12.5 items-center rounded-full px-6.5 text-sm font-bold"
            >
              Explore 7 Products
            </a>
            <button
              type="button"
              onClick={() => setLive3D((v) => !v)}
              className="clay-btn-warm inline-flex h-12.5 cursor-pointer items-center gap-2 rounded-full px-5.5 text-sm font-bold"
            >
              {live3D ? <X className="size-4" /> : <Box className="size-4" />}
              {live3D ? "Back to Diorama" : "Explore Live 3D"}
            </button>
          </div>
        </div>

        {/* Bottom Clay Stats Strip + Scroll Cue */}
        <div className="flex flex-wrap items-end justify-between gap-6 pt-4">
          <ul className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
            {facts.map((f, i) => (
              <li
                key={f.text}
                className="clay-card rounded-2xl px-5 py-3.5 text-xs font-medium text-ink/70 sm:min-w-[9.5rem] sm:text-sm"
              >
                <span
                  className="font-display block text-2xl font-extrabold sm:text-3xl"
                  style={{ color: i === 0 ? "#2547ea" : i === 1 ? "#10b981" : "#f59e0b" }}
                >
                  <Stat value={f.highlight} delay={220 + i * 110} />
                </span>
                <span className="mt-0.5 block leading-snug">{f.label}</span>
              </li>
            ))}
          </ul>

          <a
            href="#village-heading"
            className="clay-pill hidden items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-ink/80 transition hover:text-brand-700 md:inline-flex"
          >
            <ArrowDown aria-hidden className="size-3.5 animate-bounce text-brand-600" />
            Scroll to explore our world
          </a>
        </div>
      </Container>
    </section>
  );
}
