/** /llms-full.txt: the full text of every service page and article in one Markdown file for AI tools. */
import { absoluteUrl, siteConfig } from "@/config/site";
import { faqs } from "@/lib/content/faqs";
import type { Block } from "@/lib/content/legacy";
import { posts } from "@/lib/content/posts";
import { services } from "@/lib/content/services";

/** Render content blocks as Markdown, nested one level below `depth`. */
function toMarkdown(blocks: Block[], depth: number): string[] {
  return blocks.flatMap((b) => {
    switch (b.t) {
      case "h2":
        return [`${"#".repeat(depth + 1)} ${b.text}`, ""];
      case "h3":
        return [`${"#".repeat(depth + 2)} ${b.text}`, ""];
      case "p":
        return [b.text, ""];
      case "ul":
        return [...b.items.map((i) => `- ${i}`), ""];
      case "link":
        return [];
    }
  });
}

export function GET() {
  const out: string[] = [`# ${siteConfig.name}`, "", `> ${siteConfig.summary}`, ""];

  for (const s of services) {
    out.push(`## ${s.seo.h1}`, `Source: ${absoluteUrl(`/services/${s.slug}`)}`, "", s.seo.answer, "");
    out.push(...toMarkdown(s.page.blocks, 2));
    for (const f of s.seo.faqs) out.push(`### ${f.question}`, f.answer, "");
  }

  for (const p of posts) {
    out.push(
      `## ${p.title}`,
      `Source: ${absoluteUrl(`/blog/${p.slug}`)} | By ${p.author.name} | Published ${p.publishedAt}`,
      "",
      ...toMarkdown(p.blocks, 2),
    );
  }

  out.push("## FAQ", "");
  for (const f of faqs) out.push(`### ${f.question}`, f.answer, "");

  return new Response(out.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
