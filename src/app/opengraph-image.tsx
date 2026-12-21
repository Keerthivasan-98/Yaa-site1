import { siteConfig } from "@/config/site";
import { ogSize, renderOgImage } from "@/lib/seo/og";

export const alt = siteConfig.name;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ title: "AI-driven custom software development" });
}
