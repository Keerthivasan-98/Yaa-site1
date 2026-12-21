"use client";

import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt";
import { Globe2 } from "lucide-react";
import Image from "next/image";
import { ScrubText } from "@/components/motion/ScrubText";
import { Container } from "@/components/ui/Container";
import { countriesServed } from "@/lib/content/company";

const story = {
  eyebrow: "Pallipatti · Rasipuram · Namakkal",
  title: "An IT company in a Namakkal village, shipping to 7 countries",
  text: "Yaa Creations started with ₹1 lakh, two laptops, and one employee. Today our 26-person team builds ₹1.5 crore worth of software and 7 digital products from Rasipuram, Tamil Nadu for clients worldwide.",
  steps: [
    {
      num: "01",
      title: "Hire from the villages",
      text: "Discovering and empowering talent from Pallipatti, Rasipuram, and nearby towns.",
      badge: "bg-mango-500 text-white",
    },
    {
      num: "02",
      title: "Train on real products",
      text: "Developers grow on live enterprise builds and our 7 in-house digital products.",
      badge: "bg-brand-600 text-white",
    },
    {
      num: "03",
      title: "Deliver to 7 countries",
      text: "Trusted software shipped across India, Singapore, Canada, Malaysia, Germany, Qatar & Sri Lanka.",
      badge: "bg-paddy-500 text-white",
    },
  ],
};

export function VillageStory() {
  return (
    <section aria-labelledby="village-heading" className="relative overflow-hidden py-8 sm:py-12">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.08fr] lg:items-center lg:gap-16">
        <div>
          <span className="clay-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-paddy-500">
            <span className="size-2 rounded-full bg-paddy-500" />
            {story.eyebrow}
          </span>
          <h2 id="village-heading" className="mt-4 max-w-xl text-4xl font-extrabold leading-[1.06] text-ink sm:text-5xl">
            {story.title}
          </h2>
          <ScrubText
            text={story.text}
            className="mt-6 max-w-xl text-xl font-semibold leading-snug text-ink/80 sm:text-2xl"
          />

          <ol className="mt-8 grid gap-4 sm:grid-cols-3">
            {story.steps.map((s) => (
              <li key={s.title} data-reveal className="clay-card rounded-3xl p-5">
                <span className={`font-display inline-grid size-9 place-items-center rounded-xl text-sm font-extrabold shadow-sm ${s.badge}`}>
                  {s.num}
                </span>
                <h3 className="mt-3.5 text-base font-extrabold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{s.text}</p>
              </li>
            ))}
          </ol>

          {/* 7 Countries Served Ribbon */}
          <div className="mt-7">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
              <Globe2 className="size-4" />
              7 Countries We Serve
            </p>
            <ul className="flex flex-wrap gap-2">
              {countriesServed.map((c) => (
                <li
                  key={c.name}
                  className="clay-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold text-ink"
                >
                  <span className="size-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  {c.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-[1.25fr_0.9fr] sm:items-center">
          <Tilt maxTilt={5} className="sm:col-span-2">
            <TiltContent className="clay-card relative aspect-[16/9] overflow-hidden rounded-[2.25rem] bg-[#fbf3e6] p-2">
              <div className="relative h-full w-full overflow-hidden rounded-[1.75rem]">
                <Image
                  src="/media/cartoon/village-studio.jpg"
                  alt="3D cartoon cutaway miniature of the sunlit Yaa Creations software studio surrounded by Rasipuram coconut palms and green paddy fields"
                  fill
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover"
                />
              </div>
              <span className="clay-pill absolute bottom-5 left-5 rounded-full px-3.5 py-1.5 text-xs font-bold text-ink">
                26-Person Team · Rasipuram Studio
              </span>
            </TiltContent>
          </Tilt>

          <Tilt maxTilt={6} className="sm:col-span-2 sm:mx-auto sm:w-[82%]">
            <TiltContent className="clay-card flex flex-col items-center gap-4 rounded-[2rem] p-4 sm:flex-row sm:p-5">
              <div className="relative aspect-square w-36 shrink-0 overflow-hidden rounded-[1.4rem] bg-[#e5f1fc] shadow-inner sm:w-40">
                <Image
                  src="/media/cartoon/global-bridge.jpg"
                  alt="3D cartoon miniature globe showing glowing arcs connecting Tamil Nadu village studio to 7 global countries"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
              <div className="text-center sm:text-left">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-600">Namakkal → 7 Countries</p>
                <h3 className="mt-1 text-xl font-extrabold text-ink">₹1.5 Crore Global Delivery</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/70">
                  India · Singapore · Canada · Malaysia · Germany · Qatar · Sri Lanka.
                </p>
              </div>
            </TiltContent>
          </Tilt>
        </div>
      </Container>
    </section>
  );
}
