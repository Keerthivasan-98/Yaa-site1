"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
 * Scroll-linked effects. Each component owns the element it animates, so GSAP only starts
 * after React has hydrated that element (no hydration mismatches from inline styles).
 * All of them do nothing under prefers-reduced-motion.
 */

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

type DivProps = { children?: ReactNode; className?: string };

/** Layer that moves slower than the page. `strength` is the total travel in % of its height. */
export function Parallax({ children, className = "", strength = 12 }: DivProps & { strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        el,
        { yPercent: -strength / 2 },
        {
          yPercent: strength / 2,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, [strength]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Hero media frame: shrinks into a rounded "screen" as the hero scrolls away. */
export function HeroMedia({ children, className = "" }: DivProps) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.to(el, {
        clipPath: "inset(6% 4% 0% 4% round 32px)",
        scale: 0.96,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top top", end: "bottom top", scrub: true },
      });
    });
    return () => mm.revert();
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Hero copy: drifts up and fades as the hero scrolls away. */
export function HeroCopy({ children, className = "" }: DivProps) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.to(el, {
        yPercent: -25,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: el.closest("section"), start: "top top", end: "bottom top", scrub: true },
      });
    });
    return () => mm.revert();
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
