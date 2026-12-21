"use client";

import { ScrollProgress, ScrollProgressProvider } from "@animate-ui/react/primitives/scroll-progress";

/** Thin brand-coloured bar across the top of the window that fills as the page scrolls (Animate UI Scroll Progress, scaleX: compositor only). */
export function ScrollProgressBar() {
  return (
    <ScrollProgressProvider global>
      <ScrollProgress
        mode="scaleX"
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-linear-to-r from-brand-500 via-accent-500 to-accent-300"
      />
    </ScrollProgressProvider>
  );
}
