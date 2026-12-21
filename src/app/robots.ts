import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";

/**
 * AI / answer-engine crawlers. Allowing them is what makes GEO possible:
 * if they can't read your site, ChatGPT, Claude, Perplexity and Google AI can't cite it.
 * Move a bot into a `disallow: "/"` rule if you want to opt out of training or search for it.
 */
const AI_CRAWLERS = [
  "GPTBot", // OpenAI training
  "OAI-SearchBot", // ChatGPT search
  "ChatGPT-User", // ChatGPT browsing on behalf of a user
  "ClaudeBot", // Anthropic
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended", // Gemini / AI Overviews grounding
  "Applebot-Extended", // Apple Intelligence
  "Bingbot", // Bing + Copilot
  "CCBot", // Common Crawl (used by many LLMs)
  "meta-externalagent",
  "Amazonbot",
  "DuckAssistBot",
];

const PRIVATE_PATHS = ["/api/", "/_next/", "/admin/", "/*?*utm_"];

export default function robots(): MetadataRoute.Robots {
  // Block everything on preview/staging deployments so they never compete with production.
  const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true;
  if (!isProduction) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
      { userAgent: AI_CRAWLERS, allow: ["/", "/llms.txt", "/llms-full.txt"], disallow: PRIVATE_PATHS },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: siteConfig.url,
  };
}
