"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Sticky header frame holding the tactile floating clay navigation pill.
 * Always high-contrast ink text on our sunlit 3D studio palette, turning crisp white with deeper elevation on scroll.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header data-solid={solid} className="group/header pointer-events-none sticky top-0 z-50 text-ink">
      {children}
    </header>
  );
}
