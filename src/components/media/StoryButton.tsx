"use client";

import { Play, X } from "lucide-react";
import { useRef } from "react";

/**
 * "Watch our story": opens the brand film (public/media/story.mp4) in a full-screen dialog with sound.
 * Uses the native <dialog>, so Escape closes it and focus is trapped and restored by the browser.
 */
export function StoryButton({ src, poster, label = "Watch our story" }: { src: string; poster?: string; label?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  const open = () => {
    dialog.current?.showModal();
    video.current?.play().catch(() => {});
  };
  const stop = () => {
    const v = video.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="inline-flex h-13 cursor-pointer items-center gap-3 rounded-full pl-2 pr-6 font-semibold text-white transition-colors duration-200 hover:bg-white/10"
      >
        <span className="grid size-10 place-items-center rounded-full bg-accent-400 text-[#050811]">
          <Play aria-hidden className="size-4 translate-x-px fill-current" />
        </span>
        {label}
      </button>
      <dialog
        ref={dialog}
        aria-label="Yaa Creations brand film"
        onClose={stop}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto w-[min(92vw,160vh)] overflow-visible bg-transparent p-0 backdrop:bg-ink/90 backdrop:backdrop-blur-sm"
      >
        <video ref={video} src={src} poster={poster} controls playsInline preload="none" className="aspect-video w-full rounded-2xl bg-black shadow-2xl" />
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Close film"
          className="absolute -top-14 right-0 grid size-11 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
        >
          <X aria-hidden className="size-5" />
        </button>
      </dialog>
    </>
  );
}
