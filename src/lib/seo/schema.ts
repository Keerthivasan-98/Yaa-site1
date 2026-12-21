/**
 * schema.org JSON-LD builders.
 * Structured data is the backbone of SEO rich results *and* AEO/GEO: Google AI Overviews,
 * Bing Copilot, ChatGPT search and Perplexity use it to identify entities and pull answers.
 *
 * Validate output at https://validator.schema.org and https://search.google.com/test/rich-results
 */
import { absoluteUrl, siteConfig } from "@/config/site";
import { founderStory, home, products } from "@/lib/content/company";
import type { Faq } from "@/lib/content/faqs";
import { postText, type Post } from "@/lib/content/posts";
import { services, type Service } from "@/lib/content/services";

type Thing = Record<string, unknown>;

const ORG_ID = `${siteConfig.url}/#organization`;
const WEBSITE_ID = `${siteConfig.url}/#website`;
const FOUNDER_ID = `${siteConfig.url}/#founder`;

const countries = () => siteConfig.organization.areaServed.map((name) => ({ "@type": "Country", name }));

export function organizationSchema(): Thing {
  const { organization: org } = siteConfig;
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: "YaaCreations",
    legalName: org.legalName,
    slogan: siteConfig.slogan,
    url: siteConfig.url,
    logo: { "@type": "ImageObject", url: absoluteUrl(org.logo) },
    description: siteConfig.summary,
    foundingDate: org.foundingDate,
    foundingLocation: { "@type": "Place", name: org.foundingLocation },
    // Who is behind the company: a named founder is a strong E-E-A-T and entity signal.
    founder: {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: org.founder.name,
      jobTitle: org.founder.jobTitle,
      birthPlace: { "@type": "Place", name: org.founder.birthPlace },
      worksFor: { "@id": ORG_ID },
      description: founderStory.bio,
    },
    numberOfEmployees: { "@type": "QuantitativeValue", value: org.numberOfEmployees },
    email: org.email,
    telephone: org.telephone,
    address: { "@type": "PostalAddress", ...org.address },
    areaServed: countries(),
    // Topics the entity is an authority on: helps AI engines match you to questions.
    knowsAbout: [
      ...services.map((s) => s.seo.h1),
      ...home.techStack.groups.flatMap((g) => g.items.split(/,\s*/)),
      "HRMS software",
      "Telemedicine software",
      "Healthcare software development",
    ],
    // Independent press coverage: lets search and answer engines corroborate the company's claims.
    subjectOf: founderStory.press.map((a) => ({
      "@type": "NewsArticle",
      headline: a.title,
      url: a.url,
      publisher: { "@type": "Organization", name: a.name },
    })),
    // In-house products, linked to the SoftwareApplication nodes on the home page.
    owns: products.items
      .filter((p) => p.url.startsWith("http"))
      .map((p) => ({ "@type": "SoftwareApplication", name: p.name, url: p.url })),
    sameAs: [...siteConfig.socials.links],
    contactPoint: siteConfig.offices
      .filter((o) => o.telephone || o.email)
      .map((o) => ({
        "@type": "ContactPoint",
        contactType: o.name.startsWith("Sales") ? "sales" : "customer support",
        telephone: o.telephone,
        email: o.email ?? org.email,
        areaServed: o.addressCountry,
        availableLanguage: ["English"],
      })),
    location: siteConfig.offices
      .filter((o) => o.streetAddress)
      .map((o) => ({
        "@type": "Place",
        name: o.name,
        address: {
          "@type": "PostalAddress",
          streetAddress: o.streetAddress,
          addressLocality: o.addressLocality,
          addressRegion: o.addressRegion,
          postalCode: o.postalCode,
          addressCountry: o.addressCountry,
        },
      })),
  };
}

export function softwareProductSchema(p: { name: string; description: string; url: string; category: string }): Thing {
  return {
    "@type": "SoftwareApplication",
    name: p.name,
    description: p.description,
    url: p.url,
    applicationCategory: p.category,
    operatingSystem: "Web",
    publisher: { "@id": ORG_ID },
  };
}

export function websiteSchema(): Thing {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: { "@id": ORG_ID },
  };
}

export function webPageSchema(opts: { path: string; name: string; description: string; type?: string }): Thing {
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${absoluteUrl(opts.path)}#webpage`,
    url: absoluteUrl(opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: siteConfig.language,
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]): Thing {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** FAQPage: the most direct AEO signal. Answers must match the visible text on the page. */
export function faqSchema(faqs: Faq[]): Thing {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleSchema(post: Post): Thing {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: post.title,
    description: post.description,
    image: absoluteUrl(post.image.src),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: { "@type": "Person", name: post.author.name, url: absoluteUrl(post.author.url) },
    publisher: { "@id": ORG_ID },
    wordCount: postText(post).split(/\s+/).length,
    articleSection: "Software Development",
    inLanguage: siteConfig.language,
    // Marks the headline and opening paragraph as readable aloud by voice assistants.
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "article p:first-of-type"] },
  };
}

export function serviceSchema(service: Service): Thing {
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(`/services/${service.slug}`)}#service`,
    name: service.seo.h1,
    description: service.seo.description,
    serviceType: service.seo.h1,
    category: "Software development",
    provider: { "@id": ORG_ID },
    areaServed: countries(),
    url: absoluteUrl(`/services/${service.slug}`),
    mainEntityOfPage: absoluteUrl(`/services/${service.slug}`),
  };
}

export function howToSchema(name: string, steps: { name: string; text: string }[]): Thing {
  return {
    "@type": "HowTo",
    name,
    step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
  };
}

/** Combine several nodes into one @graph so they can reference each other by @id. */
export function graph(...nodes: Thing[]): Thing {
  return { "@context": "https://schema.org", "@graph": nodes };
}
