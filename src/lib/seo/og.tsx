import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };

/** Shared branded Open Graph card. Used by every opengraph-image.tsx route. */
export function renderOgImage({ title, eyebrow }: { title: string; eyebrow?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 28, opacity: 0.7, display: "flex" }}>{eyebrow ?? siteConfig.name}</div>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, display: "flex" }}>{title}</div>
        <div style={{ fontSize: 26, opacity: 0.7, display: "flex" }}>{siteConfig.url.replace(/^https?:\/\//, "")}</div>
      </div>
    ),
    ogSize,
  );
}
