import { Bot, Check, Code2, Globe, LifeBuoy, type LucideIcon, Palette, Smartphone, Users } from "lucide-react";
import { Button } from "@animate-ui/react/primitives/buttons/button";
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt";
import { SplittingText } from "@animate-ui/react/primitives/texts/splitting";
import Image from "next/image";
import Link from "next/link";
import { Stat } from "@/components/animate/Stat";
import { HorizontalScroll } from "@/components/motion/HorizontalScroll";
import { Kinetic } from "@/components/motion/Kinetic";
import { ScrubText } from "@/components/motion/ScrubText";
import { JsonLd } from "@/components/seo/JsonLd";
import { CeoSpotlight } from "@/components/sections/CeoSpotlight";
import { CinematicStoryHero } from "@/components/sections/CinematicStoryHero";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { VillageStory } from "@/components/sections/VillageStory";
import { TechEcosystem } from "@/components/three/TechEcosystem";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { home, products } from "@/lib/content/company";
import { getMedia, type MediaSlot } from "@/lib/content/media";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, softwareProductSchema, webPageSchema } from "@/lib/seo/schema";

export const metadata = buildMetadata({ path: "/" });

const serviceIcons: Record<string, LucideIcon> = {
  "custom-software-development": Code2,
  "mobile-app-development": Smartphone,
  "web-application-development": Globe,
  "ui-ux-design": Palette,
  "maintenance-and-support": LifeBuoy,
  "staff-augmentation": Users,
  "ai-ml-development": Bot,
};

const serviceThemes: Record<string, { bg: string; badge: string }> = {
  "custom-software-development": { bg: "bg-[#dce8ff]", badge: "bg-brand-600 text-white" },
  "ui-ux-design": { bg: "bg-[#fff0ed]", badge: "bg-coral-500 text-white" },
  "mobile-app-development": { bg: "bg-[#e2f7f0]", badge: "bg-paddy-500 text-white" },
  "maintenance-and-support": { bg: "bg-[#fff6dc]", badge: "bg-mango-500 text-white" },
  "web-application-development": { bg: "bg-[#e3f3ff]", badge: "bg-accent-500 text-white" },
  "staff-augmentation": { bg: "bg-[#f0ecff]", badge: "bg-violet-500 text-white" },
};

const statStyles = [
  { bg: "bg-[#2547ea] text-white", sub: "text-brand-100", bar: "bg-amber-300" },
  { bg: "bg-[#10b981] text-white", sub: "text-emerald-50", bar: "bg-white" },
  { bg: "bg-[#f59e0b] text-[#1c1917]", sub: "text-amber-950/80", bar: "bg-[#132240]" },
  { bg: "bg-[#132240] text-white", sub: "text-slate-300", bar: "bg-sky-400" },
];

const delay = (i: number) => ({ "--reveal-delay": `${Math.min(i, 6) * 80}ms` }) as React.CSSProperties;

/** Tactile 3D clay browser mockup fallback for Web App Development so all 6 Expertise cards look cohesive. */
function WebAppClayArtwork() {
  return (
    <div aria-hidden className="relative flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#ffffff_0%,#d6edff_65%,#c5e4ff_100%)] p-6">
      <div className="animate-bob relative w-full max-w-[14.5rem] -rotate-3 rounded-3xl border-2 border-white bg-white/95 p-3 shadow-[0_24px_40px_-18px_rgba(3,105,161,0.4),inset_0_2px_0_#fff]">
        <div className="flex items-center gap-1.5 border-b border-sky-100 pb-2">
          <span className="size-2.5 rounded-full bg-coral-400" />
          <span className="size-2.5 rounded-full bg-mango-400" />
          <span className="size-2.5 rounded-full bg-paddy-400" />
          <span className="ml-2 h-2.5 flex-1 rounded-full bg-sky-100" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="col-span-2 h-14 rounded-2xl bg-linear-to-br from-brand-500 to-accent-400 shadow-inner" />
          <div className="h-14 rounded-2xl bg-linear-to-br from-amber-300 to-mango-500 shadow-inner" />
          <div className="h-10 rounded-xl bg-emerald-100" />
          <div className="h-10 rounded-xl bg-sky-100" />
          <div className="h-10 rounded-xl bg-violet-100" />
        </div>
      </div>
      <div className="absolute right-6 top-10 grid size-12 rotate-6 place-items-center rounded-2xl border-2 border-white bg-linear-to-br from-brand-500 to-accent-400 text-white shadow-lg">
        <Globe className="size-6" />
      </div>
      <div className="absolute bottom-24 left-6 size-9 rounded-full border-2 border-white bg-linear-to-br from-mango-400 to-coral-400 shadow-md" />
    </div>
  );
}

function List({ items }: { items: string[] }) {
  const colors = [
    "bg-brand-600 text-white",
    "bg-paddy-500 text-white",
    "bg-mango-500 text-white",
    "bg-accent-500 text-white",
    "bg-violet-500 text-white",
    "bg-coral-500 text-white",
  ];
  return (
    <ul className="grid gap-3.5">
      {items.map((item, i) => (
        <li
          key={item}
          data-reveal
          style={delay(i)}
          className="clay-card flex items-start gap-4 rounded-2xl p-4 text-base font-semibold text-ink sm:text-lg"
        >
          <span className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-xl shadow-sm ${colors[i % colors.length]}`}>
            <Check aria-hidden className="size-4 stroke-[3]" />
          </span>
          <span className="leading-snug text-ink/90">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function HomePage() {
  const { aiServices, howWeHelp, innovation, expertise, oneSolution, whyChoose, achievements, techStack } = home;
  const techs = techStack.groups.flatMap((g) => g.items.split(/,\s*/));
  const heroFacts = achievements.items
    .filter((a) => a.highlight)
    .map((a) => ({
      text: a.text,
      highlight: a.highlight!,
      label: a.text.replace(a.highlight!, "").replace(/\s+/g, " ").trim(),
    }));

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/", name: siteConfig.title, description: siteConfig.description }),
          ...products.items.map(softwareProductSchema),
        )}
      />

      <CinematicStoryHero
        headline={home.hero.headline}
        text={home.hero.text}
        cta={home.hero.cta}
        facts={heroFacts}
      />

      <VillageStory />

      {/* AI Services: Soft sky rounded editorial feature band */}
      <section aria-labelledby="ai-heading" className="relative py-8 sm:py-10">
        <Container>
          <div className="rounded-[2.75rem] border border-white/80 bg-[linear-gradient(135deg,#e2f0ff_0%,#f7fbff_55%,#fff7e6_100%)] p-6 shadow-[0_24px_60px_-28px_rgba(24,52,108,0.22)] sm:p-10 lg:grid lg:grid-cols-[0.96fr_1.04fr] lg:items-center lg:gap-12">
            <div>
              <span className="clay-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
                AI &amp; Custom Engineering
              </span>
              <Kinetic as="h2" id="ai-heading" className="mt-4 max-w-xl text-3xl font-extrabold leading-[1.06] text-ink sm:text-5xl" text={aiServices.title} />
              <ScrubText text={aiServices.text} className="mt-4 max-w-xl text-lg font-semibold leading-relaxed text-ink/80 sm:text-xl" />
              <div className="mt-5 rounded-2xl border border-brand-200/60 bg-white/80 p-5 backdrop-blur-sm">
                <h3 className="text-lg font-extrabold text-ink">{howWeHelp.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{howWeHelp.text}</p>
              </div>
              <Button asChild>
                <Link href={aiServices.cta.href} className="clay-btn-primary mt-6 inline-flex h-12 cursor-pointer items-center rounded-full px-7 text-sm font-bold">
                  {aiServices.cta.label}
                </Link>
              </Button>
            </div>
            <div className="mt-8 lg:mt-0">
              <Tilt maxTilt={5}>
                <TiltContent className="clay-card relative overflow-hidden rounded-[2.25rem] bg-[#dcebfb] p-2.5">
                  <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[1.75rem]">
                    <Image
                      src="/media/cartoon/ai-engineering.jpg"
                      alt="Friendly 3D cartoon AI robot collaborating with two Indian software engineers assembling glowing workflow blocks"
                      fill
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </TiltContent>
              </Tilt>
            </div>
          </div>
        </Container>
      </section>

      {/* Innovation: Unique Numbered Editorial 2-Column Bento Index */}
      <section aria-labelledby="innovation-heading" className="py-8 sm:py-10">
        <Container className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="clay-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-paddy-500">
                Driving Growth
              </span>
              <Kinetic as="h2" id="innovation-heading" className="mt-3 text-3xl font-extrabold leading-[1.06] text-ink sm:text-5xl" text={innovation.title} />
            </div>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {innovation.items.map((item, i) => (
              <li key={item} data-reveal style={delay(i)} className="clay-card flex flex-col justify-between rounded-[2rem] p-6">
                <span className="font-display text-4xl font-extrabold leading-none text-brand-600/25">
                  0{i + 1}
                </span>
                <p className="mt-4 text-base font-bold leading-snug text-ink">{item}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Expertise: Horizontal scroll through tactile 3D clay service cards */}
      <section aria-labelledby="expertise-heading" className="relative isolate overflow-hidden rounded-[2.75rem] bg-white/55 py-2 shadow-[inset_0_2px_0_rgba(255,255,255,0.9)] backdrop-blur-sm sm:mx-4">
        <HorizontalScroll
          header={
            <Container className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="clay-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
                  Our Services
                </span>
                <Kinetic as="h2" id="expertise-heading" className="mt-3 text-4xl font-extrabold text-ink sm:text-6xl" text={expertise.title} />
              </div>
              <Link href="/services" className="clay-btn-soft inline-flex h-11 items-center rounded-full px-6 text-sm font-bold">
                All services →
              </Link>
            </Container>
          }
        >
          {expertise.items.map((s) => {
            const slug = s.href.split("/").pop() as MediaSlot;
            const Icon = serviceIcons[slug] ?? Code2;
            const theme = serviceThemes[slug] ?? { bg: "bg-[#e3f3ff]", badge: "bg-brand-600 text-white" };
            const media = getMedia(slug);
            return (
              <li key={s.href} className="shrink-0 snap-start">
                <Link
                  href={s.href}
                  className={`clay-card group relative flex h-[27rem] w-[19.5rem] cursor-pointer flex-col justify-between overflow-hidden rounded-[2.2rem] p-3 transition duration-300 hover:-translate-y-2 sm:h-[30.5rem] sm:w-[22.5rem]`}
                >
                  <div className={`relative flex-1 overflow-hidden rounded-[1.75rem] ${theme.bg}`}>
                    {media ? (
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes="22.5rem"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <WebAppClayArtwork />
                    )}
                  </div>
                  <div className="flex items-center gap-3.5 px-2 pb-2 pt-4">
                    <span className={`grid size-11 shrink-0 place-items-center rounded-2xl shadow-sm ${theme.badge}`}>
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <h3 className="text-lg font-extrabold leading-tight text-ink">{s.name}</h3>
                  </div>
                </Link>
              </li>
            );
          })}
        </HorizontalScroll>
      </section>

      {/* Founder & CEO Spotlight */}
      <CeoSpotlight />

      {/* One Solution CTA Band */}
      <section aria-labelledby="solution-heading" className="py-8 sm:py-10">
        <Container>
          <div className="relative isolate overflow-hidden rounded-[2.75rem] bg-[linear-gradient(135deg,#2547ea_0%,#1d35d7_52%,#0284c7_100%)] p-8 text-white shadow-[0_32px_68px_-24px_rgba(37,71,234,0.55),inset_0_2px_0_rgba(255,255,255,0.28)] sm:p-14 lg:grid lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-12">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-mango-400/35 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -bottom-24 left-12 size-72 rounded-full bg-paddy-400/28 blur-3xl" />
            <div className="relative">
              <h2 id="solution-heading" className="text-3xl font-extrabold leading-[1.06] sm:text-5xl">
                <SplittingText
                  text={oneSolution.title}
                  type="words"
                  inView
                  inViewOnce
                  stagger={0.05}
                  initial={{ opacity: 0, y: 14, filter: "blur(3px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                />
              </h2>
              <p data-reveal className="mt-5 max-w-xl text-base leading-relaxed text-brand-100 sm:text-lg">
                {oneSolution.text}
              </p>
              <Button asChild>
                <Link
                  href={oneSolution.cta.href}
                  className="clay-btn-warm mt-8 inline-flex h-13 cursor-pointer items-center rounded-full px-8 text-sm font-extrabold"
                >
                  {oneSolution.cta.label}
                </Link>
              </Button>
            </div>
            <div className="relative mt-10 hidden justify-center lg:mt-0 lg:flex">
              <div className="animate-bob relative aspect-square w-72 overflow-hidden rounded-[2.25rem] border-4 border-white/80 bg-[#e5f1fc] shadow-2xl">
                <Image
                  src="/media/cartoon/global-bridge.jpg"
                  alt="3D miniature globe connecting Tamil Nadu to Singapore and Canada"
                  fill
                  sizes="288px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Why choose */}
      <section aria-labelledby="why-heading" className="py-8 sm:py-12">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Tilt maxTilt={5} className="lg:order-last">
            <TiltContent className="clay-card relative overflow-hidden rounded-[2.5rem] bg-[#eef5fb] p-3">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem]">
                <Image
                  src="/media/cartoon/why-us-team.jpg"
                  alt="3D cartoon multi-level floating studio island with team collaborating around a rocket and security shield"
                  fill
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  className="object-cover"
                />
              </div>
            </TiltContent>
          </Tilt>
          <div>
            <span className="clay-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-mango-500">
              Why Yaa Creations
            </span>
            <Kinetic as="h2" id="why-heading" className="mt-4 text-4xl font-extrabold leading-[1.06] text-ink sm:text-5xl" text={whyChoose.title} />
            <div className="mt-8">
              <List items={whyChoose.items} />
            </div>
          </div>
        </Container>
      </section>

      {/* 7 Digital Products: Auto-rotating left photo / right content showcase */}
      <ProductShowcase title={products.title} subtitle={products.subtitle} items={products.items} />

      {/* Our Journey */}
      <JourneyTimeline />

      {/* Achievements: Bold Color-Blocked 3D Stat Tiles */}
      <section aria-labelledby="achievements-heading" className="py-8 sm:py-10">
        <Container>
          <Kinetic as="h2" id="achievements-heading" className="text-3xl font-extrabold text-ink sm:text-5xl" text={achievements.title} />
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.items.map((a, i) => {
              const st = statStyles[i % statStyles.length];
              return (
                <li
                  key={a.text}
                  data-reveal
                  style={delay(i)}
                  className={`rounded-[2rem] p-7 shadow-[0_22px_44px_-20px_rgba(19,34,64,0.3)] transition hover:-translate-y-1 ${st.bg}`}
                >
                  <span className={`mb-5 block h-1.5 w-10 rounded-full ${st.bar}`} />
                  <h3 className={`font-sans text-sm font-bold uppercase tracking-wide ${st.sub}`}>
                    {a.highlight ? (
                      a.text.split(a.highlight).map((part, j) => (
                        <span key={j}>
                          {j > 0 && (
                            <span className="font-display mb-1.5 block text-4xl font-extrabold tracking-tight text-inherit sm:text-5xl">
                              <Stat value={a.highlight} delay={i * 120} />
                            </span>
                          )}
                          {part}
                        </span>
                      ))
                    ) : (
                      <span className="font-display block text-3xl font-extrabold leading-tight tracking-tight">
                        {a.text}
                      </span>
                    )}
                  </h3>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Tech stack */}
      <section aria-labelledby="tech-heading" className="overflow-hidden py-8 sm:py-12">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.28fr] lg:items-center">
          <div>
            <span className="clay-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              Engineering Core
            </span>
            <Kinetic as="h2" id="tech-heading" className="mt-3 text-4xl font-extrabold text-ink sm:text-5xl" text={techStack.title} />
            <p className="mt-5 text-lg leading-relaxed text-ink/75">{techStack.text}</p>
            <dl className="mt-8 grid gap-3.5 sm:grid-cols-2">
              {techStack.groups.map((t) => (
                <div key={t.group} className="clay-card rounded-2xl p-4">
                  <dt className="text-sm font-extrabold text-brand-700">{t.group}</dt>
                  <dd className="mt-1 text-sm font-medium text-ink/75">{t.items}</dd>
                </div>
              ))}
            </dl>
          </div>
          <TechEcosystem groups={techStack.groups} />
        </Container>
        <div aria-hidden className="mt-10 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="animate-marquee flex w-max gap-12 font-display text-5xl font-extrabold text-brand-600/15 sm:text-7xl">
            {[0, 1].map((copy) => techs.map((t) => <span key={`${copy}-${t}`} className="whitespace-nowrap">{t}</span>))}
          </div>
        </div>
      </section>

      {/* Team teaser */}
      <section aria-labelledby="team-teaser-heading" className="py-8 sm:py-10">
        <Container>
          <div className="clay-card flex flex-col items-start justify-between gap-8 rounded-[2.5rem] p-8 sm:flex-row sm:items-center sm:p-12">
            <div>
              <h2 id="team-teaser-heading" className="text-3xl font-extrabold text-ink sm:text-5xl">
                The people who build it
              </h2>
              <p className="mt-3 max-w-lg text-lg text-ink/70">
                Engineers, designers, testers and project managers, in Chennai and Rasipuram.
              </p>
            </div>
            <Button asChild>
              <Link href="/team" className="clay-btn-primary inline-flex h-12.5 cursor-pointer items-center rounded-full px-7.5 text-sm font-bold">
                Meet our team →
              </Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
