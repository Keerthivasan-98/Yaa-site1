"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

const RM = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/**
 * Muted looping background video with a pause control.
 * - Plays only while on screen (saves battery/data), never under prefers-reduced-motion (poster only).
 * - `fallback` renders when no video file exists yet, or behind the video while it loads.
 */
export function BackgroundVideo({
  src,
  poster,
  fallback,
  label = "background video",
}: {
  src?: string;
  poster?: string;
  fallback?: ReactNode;
  label?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useSyncExternalStore(subscribe, () => window.matchMedia(RM).matches, () => false);
  const [userPaused, setUserPaused] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce || userPaused) {
      v?.pause();
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [reduce, userPaused, src]);

  return (
    <>
      {fallback && <div className="absolute inset-0">{fallback}</div>}
      {src && (
        <>
          <video
            ref={ref}
            className="absolute inset-0 size-full object-cover"
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          {!reduce && (
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={playing ? `Pause ${label}` : `Play ${label}`}
              className="glass-dark absolute bottom-6 right-6 z-10 grid size-11 cursor-pointer place-items-center rounded-full text-white transition hover:bg-white/20"
            >
              {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
            </button>
          )}
        </>
      )}
    </>
  );
}
