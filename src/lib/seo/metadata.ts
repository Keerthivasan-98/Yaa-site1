import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";

type BuildMetadataInput = {
  title?: string;
  description?: string;
  /** Route path, e.g. "/blog/my-post". Used for the canonical URL and og:url. */
  path?: string;
  /** Absolute or root-relative image. Omit to use the site-wide /opengraph-image. */
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
  /** Search terms this page targets. Falls back to `tags`, then to the site-wide list. */
  keywords?: string[];
  /** Set true for thank-you pages, drafts, internal search results, etc. */
  noIndex?: boolean;
};

/**
 * Builds per-page metadata: title, description, canonical, Open Graph, Twitter and robots.
 * Root defaults live in `rootMetadata` below; pages only pass what differs.
 */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  tags,
  keywords = tags,
  noIndex = false,
}: BuildMetadataInput = {}): Metadata {
  const url = absoluteUrl(path);
  // A page-level `openGraph` replaces the inherited one, including the root opengraph-image file,
  // so every page names its image explicitly: without this, inner pages share with no preview image.
  const images = [{ url: image ?? "/opengraph-image", width: 1200, height: 630, alt: title ?? siteConfig.name }];
  // Social cards have no title template, so add the brand here.
  const socialTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;

  return {
    // Omit unset keys: an explicit `undefined` would wipe out the root layout's defaults.
    ...(title && { title }),
    description,
    ...(keywords && { keywords }),
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title: socialTitle,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images,
      ...(type === "article" && { publishedTime, modifiedTime, authors, tags }),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      site: siteConfig.socials.twitter || undefined,
      images: images.map((i) => i.url),
    },
    ...(noIndex && { robots: { index: false, follow: true } }),
  };
}

const verificationOther: Record<string, string> = {};
if (siteConfig.verification.bing) verificationOther["msvalidate.01"] = siteConfig.verification.bing;

/** Site-wide defaults, exported from the root layout. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.author.name, url: absoluteUrl(siteConfig.author.url) }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  alternates: {
    canonical: siteConfig.url,
    types: { "application/rss+xml": absoluteUrl("/feed.xml") },
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    site: siteConfig.socials.twitter || undefined,
    creator: siteConfig.socials.twitter || undefined,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      // Allow large previews: they help in Google Discover and AI Overviews.
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: siteConfig.verification.google || undefined,
    yandex: siteConfig.verification.yandex || undefined,
    other: Object.keys(verificationOther).length > 0 ? verificationOther : undefined,
  },
};
