"use client";

import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/content/gallery";

/*
 * Gallery: an editorial bento wall.
 * - Layout: portrait photos stand tall, every few landscape photos become a large feature tile, the rest
 *   fill around them (dense grid), with three alternating corner shapes so the wall never reads as a plain grid.
 * - Motion: tiles wipe open as they scroll in, tilt toward the pointer, and re-flow smoothly when filtered;
 *   the active filter pill slides between tabs; photos open in a lightbox with arrow-key navigation.
 * - SEO: every photo is in the server-rendered HTML and links to its full-size file (works without JS).
 */

const SHAPES = [
  "rounded-[1.75rem]",
  "rounded-[1.75rem] rounded-tl-[4.5rem] rounded-br-[4.5rem]",
  "rounded-[1.75rem] rounded-tr-[4.5rem] rounded-bl-[4.5rem]",
];

const altFor = (p: Photo) => p.caption || (p.category ? `${p.category} at Yaa Creations` : "Yaa Creations team photo");

/** Tall for portraits; a 2x2 feature for the first landscape photo and every fifth after it. */
function spanFor(p: Photo, landscapeIndex: number) {
  if (p.height > p.width * 1.15) return "row-span-2";
  return landscapeIndex % 5 === 0 ? "col-span-2 row-span-2" : "";
}

function Tile({ photo, index, span, onOpen }: { photo: Photo; index: number; span: string; onOpen: () => void }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const featured = span.includes("col-span-2");

  // Tilt toward the pointer (CSS variables only: no re-render per move).
  const tilt = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduced || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
    el.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 10}deg`);
  };
  const reset = () => {
    ref.current?.style.setProperty("--ry", "0deg");
    ref.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <motion.li
      layout={!reduced}
      initial={reduced ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`${span} [perspective:900px]`}
    >
      <motion.a
        ref={ref}
        href={photo.src}
        onClick={(e) => {
          e.preventDefault();
          onOpen();
        }}
        onPointerMove={tilt}
        onPointerLeave={reset}
        aria-label={`Open photo: ${altFor(photo)}`}
        // Wipe open from the bottom as the tile scrolls into view.
        initial={reduced ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 0.9, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
        className={`group relative block h-full w-full cursor-zoom-in overflow-hidden border border-white/10 bg-white/5 transition-[transform,border-color,box-shadow] duration-300 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] hover:border-accent-400/60 hover:shadow-[0_30px_70px_-30px_rgb(34_211_238/0.55)] ${SHAPES[index % SHAPES.length]}`}
      >
        <Image
          src={photo.src}
          alt={altFor(photo)}
          fill
          sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* Caption rises on hover (always shown on feature tiles and touch screens). */}
        <span
          className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-[#050811]/90 via-[#050811]/40 to-transparent p-4 pt-12 transition duration-300 ${
            featured ? "" : "translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"
          }`}
        >
          <span>
            {photo.category && <span className="block text-xs font-semibold text-accent-300">{photo.category}</span>}
            {photo.caption && <span className={`block font-semibold text-white ${featured ? "text-lg" : "text-sm"}`}>{photo.caption}</span>}
          </span>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-400 text-[#050811]">
            <Expand aria-hidden className="size-4" />
          </span>
        </span>
      </motion.a>
    </motion.li>
  );
}

function ViewerButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/10 transition-colors hover:border-accent-400 hover:bg-accent-400 hover:text-[#050811]"
    >
      {children}
    </button>
  );
}

export function GalleryGrid({ photos, categories }: { photos: Photo[]; categories: readonly string[] }) {
  const [active, setActive] = useState<string>("All");
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const tabs = ["All", ...categories];
  const shown = active === "All" ? photos : photos.filter((p) => p.category === active);

  const show = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!dialog.current?.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const current = open === null ? null : shown[open];
  let landscape = 0;

  return (
    <LayoutGroup>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div role="tablist" aria-label="Filter photos" className="flex flex-wrap gap-1.5 rounded-[1.75rem] border border-white/10 bg-white/5 p-1.5">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={active === t}
              onClick={() => setActive(t)}
              className={`relative cursor-pointer rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                active === t ? "text-[#050811]" : "text-slate-300 hover:text-white"
              }`}
            >
              {active === t && (
                <motion.span layoutId="gallery-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-accent-400" />
              )}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="font-display text-sm text-slate-400">
          <span className="text-3xl font-extrabold text-white">{String(shown.length).padStart(2, "0")}</span> photos
        </p>
      </div>

      <ul className="mt-10 grid grid-flow-dense auto-rows-[38vw] grid-cols-2 gap-3 md:auto-rows-[25vw] md:grid-cols-3 md:gap-4 lg:auto-rows-[14rem] lg:grid-cols-4">
        <AnimatePresence initial={false}>
          {shown.map((p, i) => {
            const span = spanFor(p, p.height > p.width * 1.15 ? -1 : landscape++);
            return <Tile key={p.src} photo={p} index={i} span={span} onOpen={() => show(i)} />;
          })}
        </AnimatePresence>
      </ul>

      {/* Lightbox: native dialog (Escape closes, focus is trapped and restored by the browser). */}
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-4 backdrop:bg-[#050811]/92 backdrop:backdrop-blur-md sm:p-10"
      >
        {current && (
          <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className="pointer-events-auto relative min-h-0 w-full max-w-6xl flex-1"
              >
                <Image src={current.src} alt={altFor(current)} fill sizes="100vw" className="rounded-2xl object-contain" />
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-auto flex w-full max-w-6xl items-center justify-between gap-4 text-white">
              <p className="min-w-0 text-sm">
                <span className="font-display mr-3 font-bold text-accent-300">
                  {String((open ?? 0) + 1).padStart(2, "0")} / {String(shown.length).padStart(2, "0")}
                </span>
                {current.caption || current.category}
              </p>
              <div className="flex shrink-0 gap-2">
                <ViewerButton label="Previous photo" onClick={() => step(-1)}>
                  <ArrowLeft aria-hidden className="size-5" />
                </ViewerButton>
                <ViewerButton label="Next photo" onClick={() => step(1)}>
                  <ArrowRight aria-hidden className="size-5" />
                </ViewerButton>
                <ViewerButton label="Close viewer" onClick={close}>
                  <X aria-hidden className="size-5" />
                </ViewerButton>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </LayoutGroup>
  );
}
