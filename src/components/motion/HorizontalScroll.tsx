"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { Container } from "@/components/ui/Container";

/**
 * Clean, gap-free horizontal scrolling showcase row with smooth prev/next controls.
 * Replaces GSAP pin-spacer scrolling so there is never an empty blank gap below the cards.
 */
export function HorizontalScroll({ children, header }: { children: ReactNode; header: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * 380, behavior: "smooth" });
  };

  return (
    <div className="space-y-5 overflow-hidden py-8 sm:py-10">
      <div className="space-y-4">
        {header}
        <Container className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Scroll services left"
            className="clay-btn-soft grid size-10 cursor-pointer place-items-center rounded-full"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Scroll services right"
            className="clay-btn-soft grid size-10 cursor-pointer place-items-center rounded-full"
          >
            <ChevronRight className="size-5" />
          </button>
        </Container>
      </div>

      <ul
        ref={track}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 [scrollbar-width:none] sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
    </div>
  );
}
