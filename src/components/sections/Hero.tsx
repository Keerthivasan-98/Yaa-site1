import { ArrowDown } from "lucide-react";
import { Button } from "@animate-ui/react/primitives/buttons/button";
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic";
import { SlidingText } from "@animate-ui/react/primitives/texts/sliding";
import Link from "next/link";
import { Stat } from "@/components/animate/Stat";
import { Fragment } from "react";
import { StoryButton } from "@/components/media/StoryButton";
import { BackgroundVideo } from "@/components/media/BackgroundVideo";
import { HeroCopy, HeroMedia } from "@/components/motion/ScrollFx";
import { Container } from "@/components/ui/Container";
import { home } from "@/lib/content/company";
import { getMedia } from "@/lib/content/media";

/** Split the headline into display lines (text content stays exactly the original sentence). */
function headlineLines(text: string): string[] {
  const w = text.split(" ");
  if (w.length < 6) return [text];
  return [w.slice(0, 2).join(" "), w.slice(2, 4).join(" "), w.slice(4).join(" ")];
}

/**
 * Cinematic full-screen hero.
 * Background: the generated Google Flow video (public/media/hero.mp4) when present,
 * otherwise the site-wide 3D tech core (SiteBackdrop) shows through behind the copy.
 */
export function Hero() {
  const { hero } = home;
  const video = getMedia("heroVideo");
  const poster = getMedia("heroPoster");
  // Brand film with sound (public/media/story.mp4): shows a "Watch our story" button once the file exists.
  const story = getMedia("storyVideo");
  // Achievement figures (exact old-site wording) for the bottom strip: number large, rest of the sentence as label.
  const facts = home.achievements.items
    .filter((a) => a.highlight)
    .map((a) => ({ text: a.text, highlight: a.highlight!, label: a.text.replace(a.highlight!, "").replace(/\s+/g, " ").trim() }));
  return (
    <section aria-labelledby="hero-heading" className="relative -mt-18 h-svh max-h-[60rem] min-h-[44rem] ">
      {/* With a generated video the hero is a framed screen; otherwise the site's 3D tech core shows through. */}
      {video && (
        <HeroMedia className="absolute inset-0 overflow-hidden bg-ink [clip-path:inset(0%_0%_0%_0%_round_0px)]">
          <BackgroundVideo src={video.src} poster={poster?.src} label="hero video" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgb(5_8_17/0.8),rgb(5_8_17/0.3)_45%,rgb(5_8_17/0)_70%)]" />
        </HeroMedia>
      )}
      {/* Legibility behind the copy and along the bottom strip. */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgb(5_8_17/0.7),rgb(5_8_17/0)_55%),linear-gradient(to_top,rgb(5_8_17/0.85),rgb(5_8_17/0)_30%)]" />

      <Container className="relative flex h-full flex-col pt-28">
        {/* One left edge for headline, text and buttons; vertically centred in the space under the nav. */}
        <HeroCopy className="flex flex-1 flex-col justify-center py-10">
          {/* Exact hero copy from the old site. Spaces between lines keep the sentence intact for crawlers. */}
          <h1
            id="hero-heading"
            className="max-w-4xl text-[clamp(2.75rem,6.4vw,6rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white"
          >
            {headlineLines(hero.headline).map((line, i) => (
              <Fragment key={line}>
                {i > 0 && " "}
                <span className="line-mask">
                  <span style={{ "--i": i } as React.CSSProperties}>{line}</span>
                </span>
              </Fragment>
            ))}
          </h1>
          <div className="intro-fade mt-8 max-w-2xl" style={{ "--d": "650ms" } as React.CSSProperties}>
            <p className="answer-box text-lg leading-relaxed text-brand-100 sm:text-xl">{hero.text}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              {/* Main call to action: pulled slightly toward the pointer, label slides on hover, presses on tap. */}
              <Magnetic strength={0.25} range={110} disableOnTouch>
                <Button asChild>
                  <Link
                    href={hero.cta.href}
                    className="inline-flex h-13 cursor-pointer items-center rounded-full bg-accent-400 px-7 font-semibold text-[#050811] shadow-[0_0_28px_-6px_rgb(34_211_238/0.8)] transition-colors duration-200 hover:bg-accent-300"
                  >
                    <SlidingText text={hero.cta.label} />
                  </Link>
                </Button>
              </Magnetic>
              <Button asChild>
                <Link
                  href="/services"
                  className="glass-dark inline-flex h-13 cursor-pointer items-center rounded-full px-7 font-semibold text-white transition-colors duration-200 hover:bg-white/15"
                >
                  Our services
                </Link>
              </Button>
              {story && <StoryButton src={story.src} poster={getMedia("storyPoster")?.src} />}
            </div>
          </div>
        </HeroCopy>

        {/* Bottom strip on the same grid: achievement figures left, scroll cue right. */}
        <div
          className="intro-fade flex items-end justify-between gap-6 border-t border-white/15 py-6"
          style={{ "--d": "1000ms" } as React.CSSProperties}
        >
          <ul className="grid flex-1 grid-cols-2 gap-x-8 gap-y-3 sm:flex sm:flex-wrap sm:gap-x-12">
            {facts.map((f) => (
              <li key={f.text} className="text-sm text-brand-200">
                <span className="font-display block text-2xl font-extrabold text-white sm:text-3xl">
                  <Stat value={f.highlight} delay={1000} />
                </span>
                {f.label}
              </li>
            ))}
          </ul>
          <a href="#ai-heading" className="hidden shrink-0 items-center gap-2 text-sm text-brand-200 transition hover:text-white md:inline-flex">
            <ArrowDown aria-hidden className="size-4 animate-bounce" />
            Scroll to explore
          </a>
        </div>
      </Container>
    </section>
  );
}
