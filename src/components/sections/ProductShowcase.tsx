"use client";

import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import type { ProductItem } from "@/lib/content/company";

const AUTO_MS = 4500;

const PRODUCT_MEDIA: Record<string, { src: string; bg: string; tags: string[] }> = {
  "YaaConnect HRMS": {
    src: "/media/cartoon/product-hrms.jpg",
    bg: "bg-[#e6f0fc]",
    tags: ["Face Recognition", "Auto Payroll", "Leave & Approvals"],
  },
  "DocMotez Doctor": {
    src: "/media/cartoon/product-clinical.jpg",
    bg: "bg-[#e3f5f3]",
    tags: ["Video Consults", "Patient Records", "Digital Rx"],
  },
  "DocMotez Patient": {
    src: "/media/cartoon/service-mobile.jpg",
    bg: "bg-[#e2f7f0]",
    tags: ["Doctor Discovery", "Instant Booking", "Med Reminders"],
  },
  "YaaConnect Fr": {
    src: "/media/cartoon/village-studio.jpg",
    bg: "bg-[#fbf3e6]",
    tags: ["Field Teams", "App Store Live", "Localized UX"],
  },
  TurfyLock: {
    src: "/media/cartoon/why-us-team.jpg",
    bg: "bg-[#eef5fb]",
    tags: ["Turf Discovery", "Slot Booking", "Venue Ops"],
  },
  "Civic Survey Suite": {
    src: "/media/cartoon/global-bridge.jpg",
    bg: "bg-[#e5f1fc]",
    tags: ["Student Surveys", "GovTech", "Field Data Sync"],
  },
  "AI Workflow Studio": {
    src: "/media/cartoon/ai-engineering.jpg",
    bg: "bg-[#dcebfb]",
    tags: ["AI Automation", "Smart Dashboards", "Custom APIs"],
  },
};

/**
 * Auto-rotating 7-product split showcase:
 * - Left: Large 3D product photo with smooth crossfade + gentle scale animation
 * - Right: Synced badge, counter, title, description, feature chips, CTA & progress bar
 * - Bottom pills let visitors jump directly to any of the 7 products; pauses on hover.
 */
export function ProductShowcase({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: ProductItem[];
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const count = items.length;
  const active = items[index] ?? items[0];
  const meta = PRODUCT_MEDIA[active.name] ?? {
    src: "/media/cartoon/product-hrms.jpg",
    bg: "bg-[#e6f0fc]",
    tags: [active.badge],
  };
  const isExternal = active.url.startsWith("http");
  const isPlaying = !paused && !hovered;

  useEffect(() => {
    if (!isPlaying || count <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [isPlaying, count]);

  const goPrev = () => setIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setIndex((prev) => (prev + 1) % count);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative py-8 sm:py-12"
    >
      <Container>
        {/* Header row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="clay-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              In-House Suite · {count} Products
            </span>
            <h2 id="products-heading" className="mt-2.5 text-3xl font-extrabold text-ink sm:text-5xl">
              {title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/70 sm:text-base">{subtitle}</p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              aria-label={paused ? "Resume auto slide" : "Pause auto slide"}
              className="clay-btn-soft inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold"
            >
              {paused ? <Play className="size-3.5 text-brand-600" /> : <Pause className="size-3.5 text-brand-600" />}
              {paused ? "Play" : "Auto"}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous product"
              className="clay-btn-soft grid size-10 cursor-pointer place-items-center rounded-full"
            >
              <ChevronLeft className="size-4.5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next product"
              className="clay-btn-soft grid size-10 cursor-pointer place-items-center rounded-full"
            >
              <ChevronRight className="size-4.5" />
            </button>
          </div>
        </div>

        {/* Main Split Showcase Card: Left Photo / Right Auto-Changing Content */}
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="clay-card relative mt-6 overflow-hidden rounded-[2.25rem] p-3 sm:p-4"
        >
          <div className="grid items-center gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
            {/* LEFT: Animated Product Photo */}
            <div className={`relative aspect-[16/10] w-full overflow-hidden rounded-[1.75rem] ${meta.bg} lg:aspect-[5/4]`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.name}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={meta.src}
                    alt={`${active.name} — ${active.badge}`}
                    fill
                    sizes="(min-width: 1024px) 52vw, 100vw"
                    className="object-cover"
                    priority={index === 0}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Floating slide badge & counter */}
              <div className="clay-pill absolute left-4 top-4 flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-extrabold">
                <span className="size-2 rounded-full" style={{ backgroundColor: active.accent }} />
                <span style={{ color: active.accent }}>{active.badge}</span>
              </div>
              <div className="absolute bottom-4 right-4 rounded-full bg-ink/80 px-3.5 py-1 font-display text-xs font-bold text-white backdrop-blur-md">
                {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </div>
            </div>

            {/* RIGHT: Animated Product Content */}
            <div className="flex flex-col justify-center px-2 pb-4 lg:py-4 lg:pr-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.name}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="font-display inline-flex h-9 items-center rounded-xl px-3 text-sm font-extrabold text-white shadow-sm"
                      style={{ backgroundColor: active.accent }}
                    >
                      #{index + 1}
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-[0.16em]" style={{ color: active.accent }}>
                      {active.badge} · Yaa Creations
                    </span>
                  </div>

                  <h3 className="text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
                    {active.name}
                  </h3>

                  <p className="text-base leading-relaxed text-ink/75 sm:text-lg">
                    {active.description}
                  </p>

                  {/* Feature Tags */}
                  <ul className="flex flex-wrap gap-2 pt-1">
                    {meta.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border px-3.5 py-1 text-xs font-bold"
                        style={{
                          borderColor: `${active.accent}35`,
                          backgroundColor: `${active.accent}12`,
                          color: active.accent,
                        }}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <div className="pt-2">
                    {isExternal ? (
                      <a
                        href={active.url}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-105"
                        style={{ backgroundColor: active.accent }}
                      >
                        {active.cta}
                        <ExternalLink aria-hidden className="size-4" />
                        <span className="sr-only">for {active.name} (opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link
                        href={active.url}
                        className="inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-105"
                        style={{ backgroundColor: active.accent }}
                      >
                        {active.cta} →
                      </Link>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Auto-advance progress bar */}
              <div className="mt-7 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
                {isPlaying ? (
                  <motion.div
                    key={`${index}-${hovered}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
                    className="h-full origin-left rounded-full"
                    style={{ backgroundColor: active.accent }}
                  />
                ) : (
                  <div
                    className="h-full w-1/3 rounded-full opacity-50"
                    style={{ backgroundColor: active.accent }}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Clickable 7-Product Selector Strip */}
          <div className="mt-4 flex flex-wrap gap-2 border-t border-ink/8 pt-4">
            {items.map((p, i) => {
              const isSelected = i === index;
              return (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                    isSelected
                      ? "text-white shadow-md"
                      : "bg-brand-50/70 text-ink/75 hover:bg-brand-100/70 hover:text-ink"
                  }`}
                  style={isSelected ? { backgroundColor: p.accent } : undefined}
                >
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: isSelected ? "#ffffff" : p.accent }}
                  />
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
