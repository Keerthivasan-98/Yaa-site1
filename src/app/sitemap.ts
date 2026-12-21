import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { posts } from "@/lib/content/posts";
import { services } from "@/lib/content/services";
import { teamHasPlaceholders } from "@/lib/content/team";

/** Bump this when static pages change. A fixed date (not `new Date()`) keeps the sitemap prerendered. */
const STATIC_PAGES_UPDATED = "2026-12-20";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.6, changeFrequency: "yearly" as const },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.5, changeFrequency: "yearly" as const },
    { path: "/gallery", priority: 0.5, changeFrequency: "monthly" as const },
    // Listed once real employee details replace the placeholders in src/lib/content/team.ts.
    ...(teamHasPlaceholders ? [] : [{ path: "/team", priority: 0.5, changeFrequency: "monthly" as const }]),
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" as const },
    { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" as const },
  ].map(({ path, ...rest }) => ({ url: absoluteUrl(path), lastModified: STATIC_PAGES_UPDATED, ...rest }));

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: absoluteUrl(`/services/${s.slug}`),
    lastModified: s.updatedAt,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const postPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: absoluteUrl(`/blog/${p.slug}`),
    lastModified: p.updatedAt ?? p.publishedAt,
    changeFrequency: "monthly",
    priority: 0.7,
    images: [absoluteUrl(p.image.src)],
  }));

  return [...staticPages, ...servicePages, ...postPages];
}
