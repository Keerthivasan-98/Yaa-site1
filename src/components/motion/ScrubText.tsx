"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ElementType } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Paragraph whose words light up one by one as it scrolls through view.
 * Words are split in the HTML with the original spaces kept, so the text reads exactly the same to crawlers.
 * The dimming is applied only after hydration (and never under reduced motion).
 */
export function ScrubText({ text, as: Tag = "p", className = "" }: { text: string; as?: ElementType; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el.querySelectorAll(".w"),
        { opacity: 0.62 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 92%", end: "center 58%", scrub: 0.4 },
        },
      );
    });
    return () => mm.revert();
  });
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="w">{w}</span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
