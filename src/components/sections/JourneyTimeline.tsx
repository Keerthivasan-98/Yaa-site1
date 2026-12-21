"use client";

import { Building2, Cpu, Globe2, Laptop, Rocket, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";

const MILESTONES = [
  {
    year: "Early Career",
    title: "₹3,500/Month Salary → Technical Lead",
    text: "Eswaran Arumugam started in Chennai as a junior developer earning ₹3,500 per month and rose to Technical Lead over 9 years in IT.",
    icon: Laptop,
    color: "#f59e0b",
    bg: "bg-amber-500 text-white",
  },
  {
    year: "2019 · The Leap",
    title: "Started With ₹1 Lakh & Two Laptops",
    text: "Returning home to Pallipatti village near Rasipuram (Namakkal), he founded Yaa Creations with ₹1 lakh borrowed from his brother, two laptops, and one employee.",
    icon: Rocket,
    color: "#0ea5e9",
    bg: "bg-sky-500 text-white",
  },
  {
    year: "Resilience",
    title: "Overcoming COVID-19 & ₹5 Lakh Debt",
    text: "When pandemic hurdles pushed the young venture into debt, staying rooted near home and expanding services turned everything around.",
    icon: ShieldCheck,
    color: "#f43f5e",
    bg: "bg-coral-500 text-white",
  },
  {
    year: "7 Products",
    title: "Building In-House Platforms",
    text: "Shipped YaaConnect HRMS, YaaConnect Fr, DocMotez Doctor, DocMotez Patient, TurfyLock, Civic Survey Suite, and AI Workflow Studio.",
    icon: Cpu,
    color: "#2547ea",
    bg: "bg-brand-600 text-white",
  },
  {
    year: "26-Person Team",
    title: "Rasipuram Development Center",
    text: "Grew from 1 employee into a thriving 26-member software team mentoring graduates from Namakkal and surrounding villages.",
    icon: Building2,
    color: "#8b5cf6",
    bg: "bg-violet-500 text-white",
  },
  {
    year: "2025–2026",
    title: "₹1.5 Crore Revenue Across 7 Countries",
    text: "Delivering software to India, Singapore, Canada, Malaysia, Germany, Qatar & Sri Lanka — featured in YourStory, Moneycontrol, Dakshin News & more.",
    icon: Globe2,
    color: "#10b981",
    bg: "bg-paddy-500 text-white",
  },
];

export function JourneyTimeline() {
  return (
    <section aria-labelledby="journey-heading" className="relative overflow-hidden py-8 sm:py-12">
      <Container>
        <div className="max-w-2xl">
          <span className="clay-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-mango-500">
            Our Real Journey
          </span>
          <h2 id="journey-heading" className="mt-4 text-4xl font-extrabold leading-[1.06] text-ink sm:text-5xl">
            From ₹1 lakh &amp; 2 laptops to ₹1.5 Crore globally
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">
            Every milestone reflects grit, hometown talent in Namakkal, and the belief that world-class software can be built anywhere.
          </p>
        </div>

        <div className="relative mt-12">
          <div
            aria-hidden
            className="absolute bottom-2 left-5 top-2 w-1 rounded-full bg-linear-to-b from-amber-400 via-brand-500 to-emerald-400 md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-6 md:space-y-8">
            {MILESTONES.map((m, i) => {
              const Icon = m.icon;
              const isLeft = i % 2 === 0;
              return (
                <motion.li
                  key={m.year}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid items-center gap-6 pl-14 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  <span
                    className={`absolute left-0 top-1 grid size-11 place-items-center rounded-2xl border-2 border-white shadow-[0_10px_20px_-8px_rgba(19,34,64,0.35)] md:left-1/2 md:-translate-x-1/2 ${m.bg}`}
                  >
                    <Icon className="size-5" />
                  </span>

                  <div className={isLeft ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"}>
                    <div className="panel rounded-3xl p-7">
                      <span
                        className="inline-block rounded-full px-3 py-1 font-display text-xs font-extrabold uppercase tracking-wider"
                        style={{ backgroundColor: `${m.color}1a`, color: m.color }}
                      >
                        {m.year}
                      </span>
                      <h3 className="mt-3 text-2xl font-extrabold text-ink">{m.title}</h3>
                      <p className="mt-2 leading-relaxed text-ink/70">{m.text}</p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
