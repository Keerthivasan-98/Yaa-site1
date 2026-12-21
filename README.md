# YAA Website: Next.js with SEO, AEO and GEO

Next.js 16 (App Router, TypeScript, Tailwind v4, Cache Components) set up to rank in search engines (**SEO**), be picked as the direct answer by featured snippets and voice assistants (**AEO**), and be cited by AI tools like ChatGPT, Perplexity, Claude and Google AI Overviews (**GEO**).

## Quick start

```bash
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
npm run build && npm start
```

## Structure

```
src/
├── config/site.ts              ← START HERE: brand, URL, org details, socials, nav
├── lib/
│   ├── seo/
│   │   ├── metadata.ts         rootMetadata + buildMetadata() (title, canonical, OG, Twitter, robots)
│   │   ├── schema.ts           JSON-LD builders: Organization, WebSite, WebPage, Breadcrumb,
│   │   │                       FAQPage, BlogPosting (+speakable), Service, HowTo
│   │   └── og.tsx              shared branded Open Graph image
│   └── content/                typed content (swap for a CMS/MDX later; keep the types)
│       ├── posts.ts  services.ts  faqs.ts
├── components/
│   ├── seo/JsonLd.tsx          safe JSON-LD <script> renderer
│   ├── ui/AnswerBox.tsx        TL;DR "quick answer" block (AEO/GEO)
│   ├── ui/FaqList.tsx          visible FAQ + matching FAQPage schema
│   ├── ui/Breadcrumbs.tsx      visible breadcrumbs + BreadcrumbList schema
│   └── layout/Header.tsx Footer.tsx (NAP details for local SEO)
└── app/
    ├── layout.tsx              root metadata, viewport, Organization + WebSite graph
    ├── page.tsx  about/  contact/  faq/
    ├── services/  services/[slug]/
    ├── blog/  blog/[slug]/ (+ per-post opengraph-image.tsx)
    ├── opengraph-image.tsx     default social card
    ├── sitemap.ts              /sitemap.xml
    ├── robots.ts               /robots.txt: allows AI crawlers, blocks non-production
    ├── manifest.ts             /manifest.webmanifest
    ├── llms.txt/route.ts       /llms.txt: site map for LLMs (llmstxt.org)
    ├── llms-full.txt/route.ts  /llms-full.txt: full content for LLMs
    ├── feed.xml/route.ts       /feed.xml: RSS
    └── not-found.tsx           noindex 404
```

## What is covered

| Area | How |
|---|---|
| **SEO** | Title template, meta description, canonical URLs, Open Graph/Twitter cards, generated OG images, sitemap, robots, semantic HTML (one H1, landmarks), breadcrumbs, `next/font` (no CLS), AVIF/WebP images, static prerendering, security headers, search console verification via env |
| **AEO** | Question-style H2s answered in the first sentence, `AnswerBox` TL;DR, FAQPage schema that always matches the visible text, `speakable` markup for voice, HowTo builder |
| **GEO** | `llms.txt` + `llms-full.txt`, AI crawlers explicitly allowed in robots.txt, linked Organization/WebSite entity graph with `sameAs`, visible authors and dates (E-E-A-T, freshness), RSS feed |

## Adding a page

```tsx
export const metadata = buildMetadata({ title: "Pricing", description: "...", path: "/pricing" });
```
Then add it to `app/sitemap.ts` (and `siteConfig.nav` if it should appear in the menu).

## Launch checklist

- [ ] Fill in `src/config/site.ts` (real address, phone, email, social URLs) and add `public/logo.png`
- [ ] Set `NEXT_PUBLIC_SITE_URL` in production
- [ ] Verify the site in Google Search Console and Bing Webmaster Tools, then submit `/sitemap.xml`
- [ ] Validate pages at https://search.google.com/test/rich-results and https://validator.schema.org
- [ ] Check Core Web Vitals with PageSpeed Insights
- [ ] Create or claim your Google Business Profile with the same NAP details as the footer
- [ ] Decide which AI crawlers to allow in `app/robots.ts`

## Content migration notes (from yaacreations.com, Dec 2026)

All page text is **word for word** from the old WordPress site.

- **Where it lives:**
  - `src/lib/content/company.ts`: home, about and footer text
  - `src/lib/content/legacy/*.json`: the 7 service pages, 6 blog posts, Privacy Policy and Terms, generated from the live pages; edit the JSON to change wording
  - `src/lib/content/gallery.ts`: the 27 gallery photos (files in `public/gallery`)
  - `public/blog`: blog cover images; `public/logo.png`: the logo
- **Redirects:** every old URL 301-redirects to its new route (`legacyRedirects` in `src/lib/content/legacy/index.ts`). Blog posts keep their old slugs under `/blog/`.
- **Deliberate differences from the old site:**
  - Removed a leftover ChatGPT reply at the end of "Essential Application Maintenance and Support" ("Would you like me to elaborate…").
  - Repaired the AI/ML tool names that were split across HTML elements ("Tensor / FlowOpenAI / GPTspaCy/NLT / KDocker" → TensorFlow, OpenAI GPT, spaCy/NLTK, Docker).
  - Left out the empty "How It Works" heading on the About page.
  - Old gallery duplicate (Men's Day photo listed twice) merged.
- **Old-site text issues kept as-is (fix in the content files when you want):**
  - Hero button labelled "Call to Action".
  - SEO phrases stuffed into sentences ("software development company healthcare finance Yaa Creations", "software development trends 2025").
  - Mission statement missing a word ("Our mission is to exceptional…").
  - Garbled "Global Perspective" and "Commitment to Excellence" text.
  - Education listed with Finance's examples.
  - Cut-off words: "Platfo", "Managemen", "assessm", "measuremen".
  - Spelling "YaaCreations" in the AI/ML intro.
- **New, not on the old site:** `/faq` page (written from facts on the old site; linked from nothing in the menu, but in the sitemap: delete `src/app/faq` if unwanted), `llms.txt`, RSS feed, structured data.

## Design & motion

- Tokens in `src/app/globals.css`: ink navy, signal blue (`brand-*`), logo magenta (`accent-*`), mist. Fonts: Bricolage Grotesque (headlines) + Plus Jakarta Sans (body).
- Motion: GSAP + ScrollTrigger and Lenis smooth scroll (`src/components/motion/`).
  - Hero video frame shrinks into a rounded screen on scroll; headline lines rise on load.
  - `ScrubText`: words light up as you scroll. `HorizontalScroll`: pinned sideways services strip (desktop).
  - `data-parallax` on images, `data-reveal` (+ `data-reveal-from`) entrances, CSS aurora light on dark headers.
  - All motion is off under prefers-reduced-motion; Lenis is off on touch devices. Text is always in the server HTML.
- 3D (three.js + @react-three/fiber + @react-three/drei, `src/components/three/`):
  - `HeroScene`: refractive glass core, floating app windows (code, chart, dashboard), live network, sparkles; follows the pointer, camera pulls back on scroll.
  - `GlobeScene`: dotted globe with the office locations (Chennai, Rasipuram, Singapore, Canada) and animated arcs; drag to rotate (mouse). Used on the home page and /contact.
  - `NetworkScene`: live 3D network behind every interior page banner.
  - `Scene3D` loads each scene lazily when it nears the viewport (three.js is not in the first page load), pauses it off screen, renders a still frame for reduced motion, and skips WebGL-less browsers. Lighting is built in-scene (drei Lightformers), so nothing is downloaded from a CDN.
- Media: generated videos/images go in `public/media/` (names in `src/lib/content/media.ts`, prompts in `docs/media-prompts.md`). Missing files show designed placeholders; the hero shows aurora light behind the 3D scene until hero.mp4 is added.
- Logos: `logo-white.png` (dark backgrounds) and `logo-transparent.png` (solid header) are generated from `logo.png`.

## Team page (/team)

Edit `src/lib/content/team.ts`. It ships with **placeholder** entries. For each employee set name, role, employeeId, experience, department, `joined` (`YYYY-MM`), optional bio/skills/LinkedIn, and a photo in `public/team/` (portrait 4:5, ≥800×1000). Remove `placeholder: true`.
While any placeholder remains, `/team` is `noindex`, left out of the sitemap and emits no Person schema. Get each employee's consent before publishing their name and photo.
# Yaa-site1
