import { ArrowRight, Award, Compass, Globe2, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { about, countriesServed, founderStory } from "@/lib/content/company";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, webPageSchema } from "@/lib/seo/schema";

const description =
  "Yaa Creations is a software company in Rasipuram, Namakkal, founded in 2019 by Eswaran Arumugam: a 26-member team with 7 products and clients in 7 countries.";

const title = "About Us: Software Company in Namakkal";

export const metadata = buildMetadata({
  title,
  description,
  path: "/about",
  keywords: [
    "software company in Namakkal",
    "software company in Rasipuram",
    "IT company in Namakkal",
    "Yaa Creations",
    "Eswaran Arumugam",
    "custom software development company in Tamil Nadu",
  ],
});

const valueThemes = [
  { bg: "bg-[#2547ea] text-white", icon: Sparkles, sub: "text-brand-100" },
  { bg: "bg-[#f59e0b] text-[#1c1917]", icon: Compass, sub: "text-amber-950/80" },
  { bg: "bg-[#10b981] text-white", icon: Globe2, sub: "text-emerald-50" },
  { bg: "bg-[#132240] text-white", icon: Award, sub: "text-slate-300" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path: "/about", name: title, description, type: "AboutPage" }))} />
      <PageHeader title="Built in Namakkal. Trusted Worldwide." crumbs={[{ name: about.title, path: "/about" }]}>
        <p className="max-w-2xl text-base font-medium text-ink/75 sm:text-lg">
          {about.intro.text}
        </p>
      </PageHeader>

      <Container className="space-y-12 pb-16">
        {/* Asymmetric Magazine Bento Hero */}
        <section className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="clay-card relative overflow-hidden rounded-[2.5rem] bg-[#fbf3e6] p-2.5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2rem]">
              <Image
                src="/media/cartoon/village-studio.jpg"
                alt="3D cartoon cutaway of Yaa Creations studio in Rasipuram, Namakkal"
                fill
                priority
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="clay-pill absolute bottom-6 left-6 rounded-full px-4 py-1.5 text-xs font-extrabold text-ink">
              Pallipatti · Rasipuram · Namakkal
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {founderStory.stats.map((s) => (
              <div key={s.label} className="clay-card flex flex-col justify-between rounded-[2rem] p-6">
                <span className="h-2 w-10 rounded-full" style={{ backgroundColor: s.color }} />
                <div className="mt-6">
                  <p className="font-display text-3xl font-extrabold sm:text-4xl" style={{ color: s.color }}>
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-ink/60">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7 Countries Served Ticket Strip */}
        <section className="rounded-[2.25rem] bg-[#132240] p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Global Footprint</p>
              <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">Delivering across 7 countries</h2>
            </div>
            <ul className="flex flex-wrap gap-2">
              {countriesServed.map((c) => (
                <li
                  key={c.name}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold backdrop-blur-md"
                >
                  <span className="size-2 rounded-full" style={{ backgroundColor: c.color }} />
                  {c.name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4 Color-Blocked Values Mosaic */}
        <section className="grid gap-5 sm:grid-cols-2">
          {about.values.map((v, idx) => {
            const theme = valueThemes[idx % valueThemes.length];
            const Icon = theme.icon;
            return (
              <div key={v.title} data-reveal className={`rounded-[2.25rem] p-8 shadow-xl ${theme.bg}`}>
                <span className="grid size-12 place-items-center rounded-2xl bg-white/20 backdrop-blur-sm">
                  <Icon className="size-6" />
                </span>
                <h2 className="mt-5 text-2xl font-extrabold">{v.title}</h2>
                <p className={`mt-2.5 leading-relaxed ${theme.sub}`}>{v.text}</p>
              </div>
            );
          })}
        </section>

        {/* Split Industries + Distinctive Approach */}
        <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className="text-3xl font-extrabold text-ink">{about.industries.title}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {about.industries.items.map((item, i) => (
                <li key={item.name} className="clay-card flex items-start gap-3.5 rounded-2xl p-4">
                  <span className="font-display text-sm font-extrabold text-brand-600">0{i + 1}</span>
                  <div>
                    <h3 className="font-extrabold text-ink">{item.name}</h3>
                    <p className="text-xs text-ink/65">{item.examples}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="clay-card flex flex-col justify-between rounded-[2.25rem] p-7 sm:p-8">
            <div>
              <h2 className="text-2xl font-extrabold text-ink">{about.approach.title}</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {about.approach.items.map((a) => (
                  <li key={a} className="rounded-full bg-brand-50 px-4 py-2 text-xs font-bold text-brand-700">
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-ink/10 pt-6">
              <p className="text-sm font-medium text-ink/70">{about.team.intro}</p>
              <Link href="/team" className="clay-btn-primary mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold">
                Meet our 26-person team
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>
      </Container>
    </>
  );
}
