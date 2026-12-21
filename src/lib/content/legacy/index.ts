/**
 * Exact page content migrated from the old WordPress site (yaacreations.com).
 * The JSON files were generated from the live pages; edit them to change wording.
 */
import aiMl from "./ai-ml-development-services.json";
import customSoftware from "./custom-software-development.json";
import postMaintenance from "./essential-considerations-for-application-maintenance-and-support.json";
import postHealthcare from "./how-custom-software-development-is-transforming-healthcare-in-2025.json";
import postUx from "./maximizing-roi-through-strategic-ux-ui-design.json";
import mobile from "./mobile-app-development-services.json";
import privacy from "./privacy-policy-2.json";
import postStaff from "./scaling-your-development-team-a-guide-to-effective-staff-augmentation.json";
import maintenance from "./software-maintenance-support-services.json";
import staff from "./staff-augmentation.json";
import terms from "./terms-and-conditions.json";
import postRetail from "./the-future-of-retail-omnichannel-integration-strategies.json";
import postBanking from "./the-rise-of-mobile-first-banking-trends-and-innovations.json";
import uiUx from "./ui-ux-design-services.json";
import webApp from "./web-application-development.json";

export type Block =
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "link"; text: string; href: string };

export type LegacyPage = {
  slug: string;
  title: string;
  pageTitle: string;
  metaDescription: string;
  /** Date as printed in a blog post ("January 15, 2025"). */
  published: string | null;
  datePublished: string | null;
  dateModified: string | null;
  blocks: Block[];
};

const as = (p: unknown) => p as LegacyPage;

export const legacyServicePages = {
  customSoftware: as(customSoftware),
  mobile: as(mobile),
  webApp: as(webApp),
  uiUx: as(uiUx),
  maintenance: as(maintenance),
  staff: as(staff),
  aiMl: as(aiMl),
};

export const legacyPosts = [postHealthcare, postUx, postBanking, postRetail, postMaintenance, postStaff].map(as);

export const legacyLegal = { privacy: as(privacy), terms: as(terms) };

/** First paragraph of a page, for intros and quick answers. */
export function firstParagraph(page: LegacyPage): string {
  return page.blocks.find((b): b is { t: "p"; text: string } => b.t === "p")?.text ?? "";
}

/** Trim text to a meta-description length on a word boundary. */
export function toDescription(text: string, max = 158): string {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(" ", max - 1))}…`;
}

/** Old WordPress URLs → new routes. Used for internal links and 301 redirects. */
export const legacyRedirects: [string, string][] = [
  ["/leading-software-development-company", "/about"],
  ["/software-development-services", "/services"],
  ["/contact-us", "/contact"],
  ["/blog-software-development-trends-2025", "/blog"],
  ["/privacy-policy-2", "/privacy-policy"],
  ["/custom-software-development", "/services/custom-software-development"],
  ["/mobile-app-development-services", "/services/mobile-app-development"],
  ["/web-application-development", "/services/web-application-development"],
  ["/ui-ux-design-services", "/services/ui-ux-design"],
  ["/software-maintenance-support-services", "/services/maintenance-and-support"],
  ["/staff-augmentation", "/services/staff-augmentation"],
  ["/ai-ml-development-services", "/services/ai-ml-development"],
  ...[postHealthcare, postUx, postBanking, postRetail, postMaintenance, postStaff].map(
    (p): [string, string] => [`/${p.slug}`, `/blog/${p.slug}`],
  ),
];

/** Rewrite an absolute old-site link to the matching new route. */
export function mapLegacyHref(href: string): string {
  const path = href.replace(/^https?:\/\/(www\.)?yaacreations\.com/, "").replace(/\/$/, "") || "/";
  return legacyRedirects.find(([from]) => from === path)?.[1] ?? (href.startsWith("http") ? href : path);
}
