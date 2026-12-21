/**
 * /llms.txt: a Markdown map of the site for LLMs and AI agents (https://llmstxt.org).
 * GEO: gives AI tools a clean, curated summary and links instead of making them parse your HTML.
 * Prerendered at build time because it reads no request data.
 */
import { absoluteUrl, siteConfig } from "@/config/site";
import { faqs } from "@/lib/content/faqs";
import { posts } from "@/lib/content/posts";
import { services } from "@/lib/content/services";

export function GET() {
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.summary}`,
    "",
    siteConfig.description,
    "",
    "## Services",
    ...services.map((s) => `- [${s.seo.h1}](${absoluteUrl(`/services/${s.slug}`)}): ${s.seo.answer}`),
    "",
    "## Articles",
    ...posts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.description}`),
    "",
    "## Key facts",
    ...faqs.map((f) => `- **${f.question}** ${f.answer}`),
    "",
    "## Optional",
    `- [FAQ](${absoluteUrl("/faq")})`,
    `- [About](${absoluteUrl("/about")})`,
    `- [Contact](${absoluteUrl("/contact")})`,
    `- [Full content for LLMs](${absoluteUrl("/llms-full.txt")})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
