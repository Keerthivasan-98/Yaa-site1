/**
 * Single source of truth for brand + SEO defaults.
 * Every metadata helper, JSON-LD builder, sitemap, robots and llms.txt reads from here.
 */

/** Production falls back to the live domain so canonicals never point at localhost if the env var is missing. */
const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.NODE_ENV === "production" ? "https://yaacreations.com" : "http://localhost:3000");

export type Office = {
  name: string;
  streetAddress?: string;
  addressLocality?: string;
  addressRegion?: string;
  postalCode?: string;
  addressCountry: string;
  telephone?: string;
  email?: string;
};

export const siteConfig = {
  name: "Yaa Creations",
  shortName: "Yaa",
  /** No trailing slash. Set NEXT_PUBLIC_SITE_URL in .env for production. */
  url: rawUrl.replace(/\/$/, ""),
  /** Home page <title>: primary keyword first, brand last, 60 characters or fewer. */
  title: "Custom Software Development Company in India | Yaa Creations",
  slogan: "We Make IT Happen",
  /** 150–160 characters works best for search snippets. Leads with the primary keyword and the locations. */
  description:
    "Yaa Creations is a custom software development company in Rasipuram, Namakkal and Chennai building AI/ML solutions, web and mobile apps for 7 countries.",
  /** One-sentence answer to "What is Yaa Creations?" for answer engines and llms.txt. */
  summary:
    "Yaa Creations is a ₹1.5 crore custom software development company founded in 2019 by Eswaran Arumugam in Rasipuram, Namakkal, Tamil Nadu, with a 26-person team building 7 digital products and AI-driven software for clients in 7 countries.",
  locale: "en_IN",
  language: "en",
  /**
   * Target search terms, grouped by intent. Search engines ignore the keywords meta tag itself:
   * these only rank because the same phrases appear in titles, headings, copy and structured data.
   */
  keywords: [
    // Primary (what the company is)
    "custom software development company",
    "custom software development company in India",
    "software development company in Tamil Nadu",
    // Local (most winnable: few competitors in these towns)
    "software company in Namakkal",
    "software company in Rasipuram",
    "IT company in Namakkal",
    "software development company in Chennai",
    // Services
    "AI ML development services",
    "mobile app development company",
    "web application development company",
    "UI/UX design services",
    "software maintenance and support services",
    "IT staff augmentation services",
    // Products and industries
    "HRMS software with face recognition attendance",
    "telemedicine app development",
    "healthcare software development",
  ],
  author: {
    name: "Yaa Creations Team",
    url: "/about",
  },
  /** Used for Organization schema and the footer. */
  organization: {
    legalName: "Yaa Creations",
    logo: "/logo.png",
    foundingDate: "2019",
    numberOfEmployees: 26,
    founder: {
      name: "Eswaran Arumugam",
      jobTitle: "Founder & CEO",
      birthPlace: "Pallipatti, Rasipuram, Namakkal, Tamil Nadu",
    },
    foundingLocation: "Rasipuram, Namakkal, Tamil Nadu, India",
    email: "info@yaacreations.com",
    telephone: "+91-9080185828",
    /** Registered office: used as the primary address in schema. */
    address: {
      streetAddress: "No.108 Marutham Paradise Apartment, Urapakkam",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "603210",
      addressCountry: "IN",
    },
    areaServed: ["India", "Singapore", "Canada", "Malaysia", "Germany", "Qatar", "Sri Lanka"],
  },
  offices: [
    {
      name: "Registered Office - India",
      streetAddress: "No.108 Marutham Paradise Apartment, Urapakkam",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "603210",
      addressCountry: "IN",
    },
    {
      name: "Development Center - India",
      streetAddress: "3rd Floor, Kendy Plaza, TVS Street, V.Nagar",
      addressLocality: "Rasipuram, Namakkal",
      addressRegion: "Tamil Nadu",
      postalCode: "637408",
      addressCountry: "IN",
      telephone: "+91-9080185828",
    },
    { name: "Sales - Canada", addressCountry: "CA", telephone: "+1-819-678-3604", email: "sales@yaacreations.com" },
    { name: "Sales - Singapore", addressCountry: "SG", telephone: "+65-9380-1745", email: "sales@yaacreations.com" },
  ] satisfies Office[] as Office[],
  emails: {
    general: "info@yaacreations.com",
    careers: "hr@yaacreations.com",
    sales: "sales@yaacreations.com",
  },
  /** Profiles listed in Organization.sameAs: they help search and AI engines link your entity. */
  socials: {
    /** X/Twitter handle, e.g. "@yaacreations". Leave empty if you have none. */
    twitter: "",
    links: [
      "https://www.linkedin.com/company/yaa-creations/about/",
      "https://www.facebook.com/YaaCreations.2017",
      "https://www.instagram.com/yaacreations.2019/",
    ],
  },
  /** Paste verification tokens from each search console. Empty values are skipped. */
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
    bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? "",
    yandex: "",
  },
  themeColor: "#eef5fc",
  /** Main menu, labels as on the old site. */
  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/team" },
    {
      label: "Services",
      href: "/services",
      // Dropdown, same labels and order as the old site's menu.
      children: [
        { label: "Custom Software Development", href: "/services/custom-software-development" },
        { label: "Mobile App Development", href: "/services/mobile-app-development" },
        { label: "Web Application Development", href: "/services/web-application-development" },
        { label: "UI/UX Design", href: "/services/ui-ux-design" },
        { label: "Maintenance And Support", href: "/services/maintenance-and-support" },
        { label: "Staff Augmentation", href: "/services/staff-augmentation" },
        { label: "AI / ML Development Services", href: "/services/ai-ml-development" },
      ],
    },
    { label: "Gallery", href: "/gallery" },
    { label: "Blogs", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export type SiteConfig = typeof siteConfig;

/** Turn a path ("/blog") into an absolute URL. */
export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
