/**
 * Blog posts migrated word for word from yaacreations.com (same slugs, so old links keep working via redirects).
 * To add a post, add a JSON file in ./legacy with the same shape, or swap this for a CMS/MDX later.
 */
import { firstParagraph, legacyPosts, toDescription, type Block } from "./legacy";

export type Post = {
  slug: string;
  title: string;
  /** <title> tag text: the title tidied to fit 60 characters with the brand suffix. */
  metaTitle: string;
  description: string;
  author: { name: string; url: string };
  /** ISO date (from the "Published:" line printed in the post). */
  publishedAt: string;
  updatedAt?: string;
  image: { src: string; width: number; height: number };
  blocks: Block[];
};

const AUTHOR = { name: "Kalaiselvan Natarajan", url: "/about" };

/** Titles as listed on the old Blog page. */
const listTitles: Record<string, string> = {
  "how-custom-software-development-is-transforming-healthcare-in-2025": "Custom Software Development – Healthcare",
};

/** Shorter <title> text for posts whose printed title would be cut off in search results. */
const metaTitles: Record<string, string> = {
  "maximizing-roi-through-strategic-ux-ui-design": "Maximizing ROI With Strategic UX/UI Design",
  "essential-considerations-for-application-maintenance-and-support": "Essential Application Maintenance & Support",
};

const imageSize: Record<string, [number, number]> = {
  "how-custom-software-development-is-transforming-healthcare-in-2025": [626, 417],
};

const isoDate = (printed: string | null, fallback: string | null) => {
  const d = printed ? new Date(`${printed} 12:00 UTC`) : null;
  return d && !Number.isNaN(d.getTime()) ? d.toISOString().slice(0, 10) : (fallback ?? "").slice(0, 10);
};

export const posts: Post[] = legacyPosts
  .map((p) => {
    const [width, height] = imageSize[p.slug] ?? [1024, 682];
    return {
      slug: p.slug,
      title: listTitles[p.slug] ?? p.title,
      metaTitle: metaTitles[p.slug] ?? (listTitles[p.slug] ?? p.title).replace(" : ", ": "),
      description: toDescription(firstParagraph(p)),
      author: AUTHOR,
      publishedAt: isoDate(p.published, p.datePublished),
      updatedAt: p.dateModified?.slice(0, 10),
      image: { src: `/blog/${p.slug}.png`, width, height },
      blocks: p.blocks,
    };
  })
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

/** Plain text of a post (word count, llms-full.txt). */
export function postText(post: Post): string {
  return post.blocks.map((b) => (b.t === "ul" ? b.items.join("\n") : b.text)).join("\n");
}
