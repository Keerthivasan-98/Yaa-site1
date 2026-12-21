import type { Viewport } from "next";
import { Bricolage_Grotesque, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LogoIntroLoader } from "@/components/sections/LogoIntroLoader";
import { ScrollProgressBar } from "@/components/animate/ScrollProgressBar";
import { SiteBackdrop } from "@/components/three/SiteBackdrop";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { rootMetadata } from "@/lib/seo/metadata";
import { graph, organizationSchema, websiteSchema } from "@/lib/seo/schema";
import "./globals.css";

// next/font self-hosts fonts and removes layout shift (better CLS).
// Plus Jakarta Sans: the ui-ux-pro-max pick for professional B2B / SaaS sites.
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
// Bricolage Grotesque: characterful display face for headlines (paired with Jakarta for body text).
const bricolage = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={siteConfig.language} className={`${jakarta.variable} ${bricolage.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col overflow-x-clip">
        {/* Site-wide entity graph: Organization + WebSite. Pages add their own nodes. */}
        <JsonLd data={graph(organizationSchema(), websiteSchema())} />
        {/* Excited cartoon boy initial splash showcasing the Yaa Creations logo */}
        <LogoIntroLoader />
        {/* Fixed 3D backdrop behind every page (never intercepts clicks). */}
        <SiteBackdrop />
        <ScrollProgressBar />
        <Header />
        {/* Pages control their own width: full-bleed sections + <Container>. */}
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <SmoothScroll />
      </body>
    </html>
  );
}
