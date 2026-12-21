"use client";

import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt";
import { Award, ExternalLink, Newspaper, Quote, Sparkles, Trophy } from "lucide-react";
import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { founderStory } from "@/lib/content/company";

/**
 * Dramatic Spotlight Founder & CEO section featuring Eswaran Arumugam:
 * - Animated sweeping stage beam + interactive mouse spotlight
 * - Toggle between the real YourStory/Press feature poster & 3D cartoon founder avatar
 * - Auto-scrolling horizontal achievements marquee (pauses on hover)
 * - Auto-scrolling vertical press articles reel (Moneycontrol, Goodreturns, Dakshin News, ReadPrism, DailyPinnacle)
 */
export function CeoSpotlight() {
  const [viewMode, setViewMode] = useState<"press" | "cartoon">("press");
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(40);
  const smoothX = useSpring(spotX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(spotY, { stiffness: 90, damping: 20 });
  const [pos, setPos] = useState({ x: 50, y: 40 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    spotX.set(x);
    spotY.set(y);
    setPos({ x, y });
  };

  return (
    <section
      id="ceo-vision"
      aria-labelledby="ceo-heading"
      className="relative overflow-hidden py-8 sm:py-12"
    >
      <Container>
        {/* Theatrical Spotlight Stage */}
        <div
          onMouseMove={onMove}
          className="relative isolate overflow-hidden rounded-[2.75rem] border border-amber-300/25 bg-[radial-gradient(ellipse_at_50%_0%,#1e3a8a_0%,#0f1d45_48%,#070e26_100%)] text-white shadow-[0_38px_90px_-28px_rgba(15,29,69,0.72),inset_0_2px_0_rgba(255,255,255,0.18)]"
        >
          {/* Sweeping overhead golden stage spotlight beam */}
          <div
            aria-hidden
            className="animate-spotlight-sweep pointer-events-none absolute -top-32 left-1/4 h-[34rem] w-[26rem] bg-[conic-gradient(from_170deg_at_50%_0%,transparent_0deg,rgba(251,191,36,0.34)_18deg,rgba(56,189,248,0.18)_32deg,transparent_52deg)] blur-2xl"
          />

          {/* Interactive pointer-tracking spotlight halo */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(480px circle at ${pos.x}% ${pos.y}%, rgba(251, 191, 36, 0.16), rgba(56, 189, 248, 0.08) 40%, transparent 72%)`,
            }}
          />
          <motion.span aria-hidden style={{ left: smoothX, top: smoothY }} className="sr-only" />

          {/* Top Content Grid */}
          <div className="relative grid gap-10 p-7 sm:p-12 lg:grid-cols-[0.86fr_1.14fr] lg:items-center lg:gap-14">
            {/* Left: Real Spotlight Feature Card (toggleable with 3D Cartoon Avatar) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto w-full max-w-[23rem] space-y-4"
            >
              <Tilt maxTilt={6}>
                <TiltContent className="relative overflow-hidden rounded-[2rem] border-2 border-amber-300/40 bg-[#0b1533] p-2 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.65),0_0_42px_-12px_rgba(251,191,36,0.4)]">
                  <div className={`relative w-full overflow-hidden rounded-[1.5rem] ${viewMode === "press" ? "aspect-[3/4]" : "aspect-square"}`}>
                    <Image
                      src={viewMode === "press" ? founderStory.posterImage : founderStory.avatarImage}
                      alt={
                        viewMode === "press"
                          ? "Eswaran Arumugam founder of Yaa Creations — From a Namakkal village to 7 countries, ₹1.5 Crore 2025 revenue"
                          : "3D stylized cartoon avatar of Yaa Creations founder"
                      }
                      fill
                      sizes="(min-width: 1024px) 24rem, 90vw"
                      className={viewMode === "press" ? "object-cover object-top" : "object-cover"}
                    />
                  </div>
                </TiltContent>
              </Tilt>

              {/* Toggle between real press feature & 3D cartoon style */}
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode("press")}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    viewMode === "press"
                      ? "bg-amber-400 text-[#0f172a] shadow-[0_0_18px_rgba(251,191,36,0.5)]"
                      : "border border-white/20 bg-white/10 text-slate-200 hover:bg-white/20"
                  }`}
                >
                  Press Spotlight
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("cartoon")}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    viewMode === "cartoon"
                      ? "bg-sky-400 text-[#0f172a] shadow-[0_0_18px_rgba(56,189,248,0.5)]"
                      : "border border-white/20 bg-white/10 text-slate-200 hover:bg-white/20"
                  }`}
                >
                  3D Concept Avatar
                </button>
              </div>
              <p className="text-center text-[11px] font-medium text-amber-200/80">{founderStory.sourceNote}</p>
            </motion.div>

            {/* Right: Founder Narrative, Stats & Auto-Scrolling Press Reel */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-400/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-200 backdrop-blur-md">
                <Trophy aria-hidden className="size-3.5 text-amber-300" />
                {founderStory.eyebrow}
              </div>

              <h2 id="ceo-heading" className="text-3xl font-extrabold leading-[1.06] text-white sm:text-5xl">
                {founderStory.headline}
              </h2>

              <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md">
                <Quote aria-hidden className="size-7 text-amber-300/80" />
                <blockquote className="mt-2.5 text-lg font-medium leading-relaxed text-white sm:text-xl">
                  “{founderStory.quote}”
                </blockquote>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{founderStory.bio}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                  <div>
                    <p className="text-base font-extrabold text-amber-300">{founderStory.name}</p>
                    <p className="text-xs font-medium text-sky-200">{founderStory.role}</p>
                  </div>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-bold text-emerald-200">
                    {founderStory.origin}
                  </span>
                </div>
              </div>

              {/* 4 Key Milestone Counters */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {founderStory.stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-white/12 bg-white/[0.07] px-4 py-3.5 text-center backdrop-blur-md transition hover:-translate-y-0.5 hover:border-amber-300/45"
                  >
                    <span className="font-display block text-2xl font-extrabold sm:text-3xl" style={{ color: s.color }}>
                      {s.value}
                    </span>
                    <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-300">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Auto-Scrolling Vertical Press Coverage Reel */}
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#071029]/75 p-4 backdrop-blur-md">
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-sky-300">
                    <Newspaper className="size-3.5" />
                    In The News · Auto-Scrolling
                  </span>
                  <span className="text-[11px] text-slate-400">Hover to pause</span>
                </div>
                <div className="relative h-36 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]">
                  <ul className="animate-marquee-vertical space-y-2.5">
                    {[0, 1].map((copy) =>
                      founderStory.press.map((article) => (
                        <li key={`${copy}-${article.url}`}>
                          <a
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5 transition hover:border-amber-300/45 hover:bg-white/10"
                          >
                            <div className="min-w-0">
                              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                                {article.name}
                              </span>
                              <p className="truncate text-sm font-medium text-slate-100 group-hover:text-white">
                                {article.title}
                              </p>
                            </div>
                            <ExternalLink aria-hidden className="size-4 shrink-0 text-sky-300" />
                          </a>
                        </li>
                      )),
                    )}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Automatic Horizontal Scrolling Achievements Ticker */}
          <div className="relative border-t border-white/12 bg-linear-to-r from-amber-400/15 via-sky-400/15 to-emerald-400/15 py-4 backdrop-blur-md">
            <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
              <div className="animate-marquee-fast flex w-max items-center gap-8">
                {[0, 1].map((copy) =>
                  founderStory.ticker.map((item, idx) => (
                    <span
                      key={`${copy}-${item}`}
                      className="inline-flex items-center gap-3 whitespace-nowrap text-sm font-extrabold tracking-wide text-white"
                    >
                      {idx % 2 === 0 ? (
                        <Sparkles aria-hidden className="size-4 text-amber-300" />
                      ) : (
                        <Award aria-hidden className="size-4 text-sky-300" />
                      )}
                      {item}
                    </span>
                  )),
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
